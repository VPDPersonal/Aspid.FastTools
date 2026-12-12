import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkInstallation } from './skill-installation.mjs';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'fasttools-skills-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, '.agents'));
  symlinkSync('../.claude/skills', join(root, '.agents/skills'));
  const lock = { version: 1, skills: {} };
  for (const name of ['asp-branch', 'asp-commit', 'asp-pr']) {
    const dir = join(root, '.claude/skills', name);
    mkdirSync(join(dir, 'scripts'), { recursive: true });
    writeFileSync(join(dir, 'SKILL.md'), name);
    writeFileSync(join(dir, 'scripts/ctx.sh'), 'echo ok');
    lock.skills[name] = {
      source: 'VPDPersonal/Aspid.AgentKit', sourceType: 'github', skillPath: `asp-git/skills/${name}/SKILL.md`,
      computedHash: createHash('sha256').update('scripts/ctx.shecho okSKILL.md' + name).digest('hex'),
    };
  }
  function errors() {
    writeFileSync(join(root, 'skills-lock.json'), JSON.stringify(lock));
    const messages = [];
    checkInstallation(root, (file, reason) => messages.push(file + ': ' + reason));
    return messages;
  }
  return { root, lock, errors };
}

test('shared skills require the intended relative link, even if the files are readable', t => {
  const { root, errors } = fixture(t);
  assert.deepEqual(errors(), []);
  const link = join(root, '.agents/skills');
  rmSync(link);
  assert.match(errors().join(), /relative symlink/);
  symlinkSync(join(root, '.claude/skills'), link);
  assert.match(errors().join(), /relative symlink/);
});

test('the Git skills must be both pinned and installed from AgentKit', t => {
  const { root, lock, errors } = fixture(t);
  delete lock.skills['asp-commit'];
  lock.skills['asp-pr'].source = 'other/repo';
  rmSync(join(root, '.claude/skills/asp-branch'), { recursive: true });
  const messages = errors().join();
  assert.match(messages, /source for asp-commit/);
  assert.match(messages, /source for asp-pr/);
  assert.match(messages, /asp-branch: missing/);
});

test('locked content includes the skill body, helpers and any extra files', t => {
  const { root, errors } = fixture(t);
  writeFileSync(join(root, '.claude/skills/asp-branch/SKILL.md'), 'drift');
  rmSync(join(root, '.claude/skills/asp-commit/scripts/ctx.sh'));
  writeFileSync(join(root, '.claude/skills/asp-pr/extra.md'), 'drift');
  assert.equal(errors().filter(message => message.includes('content differs')).length, 3);
});

test('installed PR lookup distinguishes a missing PR from an unavailable GitHub CLI', t => {
  const { root } = fixture(t);
  const scripts = fileURLToPath(new URL('../.claude/skills/asp-pr/scripts/', import.meta.url));
  const gh = join(root, 'gh');
  writeFileSync(gh, `#!/bin/sh
case "$RESULT" in
  absent) echo 'no pull requests found for branch "main"' >&2; exit 1 ;;
  failure) exit 4 ;;
  found) echo '42 draft=true base=main labels=[] test' ;;
esac
`);
  chmodSync(gh, 0o755);
  execFileSync('git', ['init', '-q', '-b', 'main', root]);
  const env = { ...process.env, PATH: root + ':' + process.env.PATH, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' };
  execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.invalid',
    'commit', '--allow-empty', '-qm', 'initial'], { cwd: root, env });
  const lookup = RESULT => execFileSync('sh', [join(scripts, 'ctx.sh'), root], { encoding: 'utf8', env: { ...env, RESULT } });
  assert.match(lookup('failure'), /^PR unknown$/m);
  assert.match(lookup('absent'), /^PR none$/m);
  assert.match(lookup('found'), /^PR 42 /m);
  const rules = readFileSync(resolve(scripts, '../SKILL.md'), 'utf8');
  assert.doesNotMatch(rules, /gh pr-ready/);
  assert.match(rules, /gh pr ready/);
});
