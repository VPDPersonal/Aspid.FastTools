import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const script = name => fileURLToPath(new URL(name, import.meta.url));
const fields = ['preserved', 'engine', 'generic', 'samplePattern', 'samplePatternInstance'];
const required = fields.map(name => `AOTCHECK required ${name} ok type`);
const plain = 'AOTCHECK reference plain ok type';
const done = 'AOTCHECK DONE';

function checkLog(lines, needPlain = false) {
  const result = spawnSync('awk', ['-v', `need_plain=${Number(needPlain)}`, '-f', script('player-aotcheck.awk')], {
    input: lines.join('\n') + '\n',
    encoding: 'utf8',
  });
  assert.ifError(result.error);
  assert.equal(result.stderr, '');
  return [result.status, result.stdout.trim()];
}

test('Player QA requires all five named fields and a completion marker', () => {
  assert.deepEqual(checkLog([done]), [1, '0/5']);
  assert.deepEqual(checkLog([...required.slice(1), done]), [1, '4/5']);
  assert.deepEqual(checkLog(required), [1, 'no-run']);
  assert.deepEqual(checkLog([...required, done, done]), [1, 'no-run']);
  assert.deepEqual(checkLog([...required, done].map(line => `Unity log: ${line}\r`)), [0, '5/5']);
});

test('duplicate and unexpected fields cannot replace missing results', () => {
  assert.deepEqual(checkLog([...required.slice(1), required[1], done]), [1, '4/5 invalid']);
  assert.deepEqual(checkLog([...required, 'AOTCHECK required another ok type', done]), [1, '5/5 invalid']);
  assert.deepEqual(checkLog([...required, required[3], done]), [1, '5/5 invalid']);
});

test('Mono and Minimal require one passing plain reference', () => {
  const missing = plain.replace(' ok ', ' MISSING ');
  assert.deepEqual(checkLog([...required, plain, done], true), [0, '5/5']);
  assert.deepEqual(checkLog([...required, done], true), [1, '5/5 plain-failed']);
  assert.deepEqual(checkLog([...required, missing, done], true), [1, '5/5 plain-failed']);
  assert.deepEqual(checkLog([...required, plain, plain, done], true), [1, '5/5 plain-failed']);
  assert.deepEqual(checkLog([...required, missing, done]), [0, '5/5']);
});

const uuid = '10000000-1000-1000-1000-100000000000';
const catalog = {
  devices: {'com.apple.CoreSimulator.SimRuntime.iOS-17-0': [{name: 'iPhone Existing', state: 'Booted', udid: 'EXISTING'}]},
  devicetypes: [{name: 'iPhone Older', identifier: 'old-model'}],
  runtimes: [
    {version: '17.0', identifier: 'com.apple.CoreSimulator.SimRuntime.iOS-17-0', isAvailable: true},
    {version: '17.10', identifier: 'com.apple.CoreSimulator.SimRuntime.iOS-17-10', isAvailable: true,
      supportedDeviceTypes: [{name: 'iPhone New', identifier: 'supported-model'}]},
    {version: '19.0', identifier: 'com.apple.CoreSimulator.SimRuntime.iOS-19-0', isAvailable: false},
  ],
};

function runSimulator(t, failAt = '', created = uuid) {
  const path = mkdtempSync(join(tmpdir(), 'fasttools-player-test-'));
  t.after(() => rmSync(path, {recursive: true, force: true}));
  const trace = join(path, 'trace');
  writeFileSync(join(path, 'uuidgen'), '#!/bin/sh\nprintf "%s\\n" unique-test-name\n', {mode: 0o755});
  writeFileSync(join(path, 'perl'), '#!/bin/sh\nshift 3\nexec "$@"\n', {mode: 0o755});
  writeFileSync(join(path, 'xcrun'), `#!/bin/sh
printf '%s\\n' "$*" >> "$TRACE"
[ "$2" = "$FAIL_AT" ] && exit 42
case "$2" in
  list) printf '%s\\n' "$CATALOG" ;;
  create) printf '%s\\n' "$CREATED" ;;
esac
`, {mode: 0o755});
  const result = spawnSync('bash', [script('run-player-simulator.sh'), '/test/Some Player.app', 'test.bundle', '5'], {
    env: {...process.env, PATH: path + delimiter + process.env.PATH, TRACE: trace, CATALOG: JSON.stringify(catalog),
      FAIL_AT: failAt, CREATED: created},
    encoding: 'utf8',
  });
  assert.ifError(result.error);
  return {status: result.status, stderr: result.stderr, calls: readFileSync(trace, 'utf8').trim().split('\n')};
}

test('iOS QA uses a new compatible simulator even with another iPhone booted', t => {
  const {status, stderr, calls} = runSimulator(t);
  assert.equal(status, 0, stderr);
  assert.deepEqual(calls, [
    'simctl list --json',
    'simctl create FastTools PlayerBuildCheck unique-test-name supported-model com.apple.CoreSimulator.SimRuntime.iOS-17-10',
    `simctl boot ${uuid}`,
    `simctl bootstatus ${uuid} -b`,
    `simctl install ${uuid} /test/Some Player.app`,
    `simctl launch --console-pty ${uuid} test.bundle`,
    `simctl shutdown ${uuid}`,
    `simctl delete ${uuid}`,
  ]);
});

test('iOS QA cleans up its own simulator after a failure and rejects invalid device IDs', t => {
  const failure = runSimulator(t, 'install');
  assert.equal(failure.status, 42);
  assert.deepEqual(failure.calls.slice(-2), [`simctl shutdown ${uuid}`, `simctl delete ${uuid}`]);
  assert.equal(failure.calls.some(call => call.startsWith('simctl launch')), false);
  const malformed = runSimulator(t, '', 'booted');
  assert.equal(malformed.status, 1);
  assert.equal(malformed.calls.length, 2);
});
