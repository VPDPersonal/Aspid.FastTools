import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {test} from 'node:test';
import {generateApi} from './generate-api.mjs';

const stageDirs = site => fs.readdirSync(site).filter(name => name.startsWith('.api-generation-'));

function setup(t) {
  const site = fs.mkdtempSync(path.join(os.tmpdir(), 'aspid-api-test-'));
  t.after(() => fs.rmSync(site, {recursive: true, force: true}));
  fs.mkdirSync(path.join(site, 'api'));
  fs.writeFileSync(path.join(site, 'api/Old.md'), 'previous documentation');
  fs.mkdirSync(path.join(site, 'docfx'));
  fs.copyFileSync(new URL('../docfx/docfx.json', import.meta.url), path.join(site, 'docfx/docfx.json'));
  const git = (...args) => execFileSync('git', args, {cwd: site, stdio: 'ignore'});
  git('init', '--quiet');
  git('add', 'api');
  git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', 'Fixture');
  return site;
}

function pipeline(site, {failAt, empty} = {}) {
  let output;
  let generatedProjects;
  return (program, args, cwd) => {
    assert.equal(cwd, site);
    assert.equal(fs.readFileSync(path.join(site, 'api/Old.md'), 'utf8'), 'previous documentation');
    if (args[0] === 'scripts/docfx-projects.mjs') {
      generatedProjects = args[1];
      assert.match(generatedProjects, /\.api-generation-/);
      fs.mkdirSync(generatedProjects);
    } else if (program === 'docfx') {
      const config = JSON.parse(fs.readFileSync(args[1], 'utf8')).metadata[0];
      assert.equal(config.filter, 'filterConfig.yml');
      assert.equal(path.resolve(path.dirname(args[1]), config.src[0].src), generatedProjects);
      output = path.resolve(path.dirname(args[1]), config.dest);
      assert.notEqual(output, path.join(site, 'api'));
      fs.mkdirSync(output);
      if (!empty) fs.writeFileSync(path.join(output, 'New.md'), 'new documentation');
    } else {
      assert.deepEqual(args, ['scripts/docfx-postprocess.mjs', output]);
      fs.writeFileSync(path.join(output, 'sidebar.js'), 'new sidebar');
    }
    if (args[0] === failAt) throw new Error('fixture failure');
  };
}

for (const step of ['scripts/docfx-projects.mjs', 'metadata', 'scripts/docfx-postprocess.mjs']) {
  test(`a failure at ${step} preserves existing API and removes staging files`, t => {
    const site = setup(t);
    fs.writeFileSync(path.join(site, 'api/Unrelated.md'), 'local edits');
    assert.throws(() => generateApi(site, pipeline(site, {failAt: step})), /fixture failure/);
    assert.equal(fs.readFileSync(path.join(site, 'api/Old.md'), 'utf8'), 'previous documentation');
    assert.equal(fs.readFileSync(path.join(site, 'api/Unrelated.md'), 'utf8'), 'local edits');
    assert.deepEqual(stageDirs(site), []);
    assert.deepEqual(fs.readdirSync(path.join(site, 'docfx')), ['docfx.json']);
  });
}

test('replaces a clean API only once the complete output exists', t => {
  const site = setup(t);
  generateApi(site, pipeline(site));
  assert.deepEqual(fs.readdirSync(path.join(site, 'api')).sort(), ['New.md', 'sidebar.js']);
  assert.deepEqual(stageDirs(site), []);
});

test('a successful generation keeps the previous tree with local edits', t => {
  const site = setup(t);
  fs.writeFileSync(path.join(site, 'api/Unrelated.md'), 'local edits');
  generateApi(site, pipeline(site));
  const [stage] = stageDirs(site);
  assert.equal(stageDirs(site).length, 1);
  assert.equal(fs.readFileSync(path.join(site, stage, 'previous/Unrelated.md'), 'utf8'), 'local edits');
  assert.deepEqual(fs.readdirSync(path.join(site, 'api')).sort(), ['New.md', 'sidebar.js']);
});

test('does not replace the committed API with an empty generation', t => {
  const site = setup(t);
  assert.throws(() => generateApi(site, pipeline(site, {empty: true})), /produced no Markdown/);
  assert.deepEqual(fs.readdirSync(path.join(site, 'api')), ['Old.md']);
});

test('a repeat with the same output leaves local generated content in place without another backup', t => {
  const site = setup(t);
  generateApi(site, pipeline(site));
  const repeat = (program, args) => {
    if (program === 'docfx') {
      const config = JSON.parse(fs.readFileSync(args[1], 'utf8')).metadata[0];
      const output = path.resolve(path.dirname(args[1]), config.dest);
      fs.mkdirSync(output);
      fs.copyFileSync(path.join(site, 'api/New.md'), path.join(output, 'New.md'));
    } else if (args[0] === 'scripts/docfx-postprocess.mjs') {
      fs.copyFileSync(path.join(site, 'api/sidebar.js'), path.join(args[1], 'sidebar.js'));
    }
  };
  const before = fs.statSync(path.join(site, 'api/New.md'));
  generateApi(site, repeat);
  assert.equal(fs.statSync(path.join(site, 'api/New.md')).ino, before.ino);
  assert.deepEqual(stageDirs(site), []);
});
