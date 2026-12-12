import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const verifier = fileURLToPath(new URL('./verify-release.mjs', import.meta.url));
const generator = fileURLToPath(new URL('./package-changelog.mjs', import.meta.url));
const packagePath = 'Aspid.FastTools/Packages/tech.aspid.fasttools';

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'verify-fasttools-release-test-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd }).toString().trim();
  git('init', '--quiet', '--initial-branch=main');
  git('config', 'user.name', 'Release Fixture');
  git('config', 'user.email', 'fixture@example.invalid');
  for (const dir of [packagePath, 'scripts', 'skills/example']) mkdirSync(join(cwd, dir), { recursive: true });
  copyFileSync(generator, join(cwd, 'scripts/package-changelog.mjs'));
  const write = (file, contents) => writeFileSync(join(cwd, file), contents);
  const notes = (date, body = '- Released.') => write('CHANGELOG.md', `## [1.2.3] — ${date}\n\n${body}\n`);
  const commit = () => {
    git('add', '.');
    git('commit', '--quiet', '-m', 'Fixture snapshot');
    return git('rev-parse', 'HEAD');
  };
  write(packagePath + '/package.json', '{"version":"1.2.3"}');
  write('skills/example/SKILL.md', '# Example\n');
  notes('2026-01-01');
  const upload = commit();
  const verify = (...args) => spawnSync(process.execPath, [verifier, ...args], { cwd, encoding: 'utf8' });
  const publish = () => {
    git('tag', '-a', 'v1.2.3', '-m', 'Source snapshot');
    execFileSync(process.execPath, [join(cwd, 'scripts/package-changelog.mjs'), 'v1.2.3']);
    git('tag', 'upm/1.2.3', git('subtree', 'split', '--quiet', '--prefix=' + packagePath, commit()));
    git('tag', 'skills/1.2.3', git('subtree', 'split', '--quiet', '--prefix=skills', 'v1.2.3'));
  };
  return { git, verify, upload, commit, write, notes, publish };
}

test('only the release heading date may differ between the upload and merge candidates', (t) => {
  const { verify, upload, commit, notes, write } = fixture(t);
  notes('2026-01-02');
  const accepted = verify('candidate', '1.2.3', upload, commit());
  assert.equal(accepted.status, 0, accepted.stderr);
  notes('2026-01-02', '- Changed release notes.');
  const changedNotes = verify('candidate', '1.2.3', upload, commit());
  assert.equal(changedNotes.status, 1);
  assert.match(changedNotes.stderr, /beyond the release date/);
  write(packagePath + '/unexpected.txt', 'Unexpected package member');
  const changedTree = verify('candidate', '1.2.3', upload, commit());
  assert.equal(changedTree.status, 1);
  assert.match(changedTree.stderr, /unexpected\.txt/);
});

test('published verification follows the exact tags even when the channel branch advances', (t) => {
  const { git, verify, commit, write, publish } = fixture(t);
  publish();
  write(packagePath + '/package.json', '{"version":"2.0.0"}');
  git('branch', 'upm', git('subtree', 'split', '--quiet', '--prefix=' + packagePath, commit()));
  const advanced = verify('published', '1.2.3');
  assert.equal(advanced.status, 0, advanced.stderr);
  write('skills/example/SKILL.md', '# Changed example\n');
  git('tag', '-f', 'skills/1.2.3', git('subtree', 'split', '--quiet', '--prefix=skills', commit()));
  const changedSkills = verify('published', '1.2.3');
  assert.equal(changedSkills.status, 1);
  assert.match(changedSkills.stderr, /skills tree differs/);
});

test('candidate skills require a regular entry point for every folder', (t) => {
  const { verify, upload, git, commit, write } = fixture(t);
  const valid = verify('skills', '1.2.3', upload);
  assert.equal(valid.status, 0, valid.stderr);
  assert.match(verify('skills', '1.2.4', upload).stderr, /expected 1.2.4/);
  write('skills/example/README.md', '# Missing entry point');
  git('rm', 'skills/example/SKILL.md');
  const missing = verify('skills', '1.2.3', commit());
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /no regular SKILL\.md/);
});

test('candidate verification does not execute a different generator from a Git ref', t => {
  const { verify, upload, write, commit } = fixture(t);
  write('scripts/package-changelog.mjs', "throw new Error('unexpected execution');");
  const result = verify('candidate', '1.2.3', upload, commit());
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Check the changelog generator/);
  assert.doesNotMatch(result.stderr, /unexpected execution/);
});
