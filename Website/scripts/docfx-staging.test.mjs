import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {test} from 'node:test';
import {stagedDirectory} from './docfx-staging.mjs';

test('DocFX stages accept only the intended child of a real per-run directory', t => {
  const site = fs.mkdtempSync(path.join(os.tmpdir(), 'docfx-stage-test-'));
  t.after(() => fs.rmSync(site, {recursive: true, force: true}));
  const stage = fs.mkdtempSync(path.join(site, '.api-generation-'));
  const projects = path.join(stage, 'projects');
  const fakeStage = path.join(site, '.api-generation-symlink');
  fs.symlinkSync(stage, fakeStage, 'dir');
  assert.equal(stagedDirectory(site, projects, 'projects'), projects);
  for (const wrongPath of [
    undefined,
    site,
    path.join(site, 'api'),
    path.join(site, '.api-generation-missing', 'projects'),
    path.join(fakeStage, 'projects'),
    path.join(stage, 'output'),
  ]) {
    assert.throws(() => stagedDirectory(site, wrongPath, 'projects'), /npm run api/);
  }
});
