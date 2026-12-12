import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('compare-unity-styles.mjs', import.meta.url));

test('reports only IStyle property changes and rejects an unrelated module', t => {
  const dir = mkdtempSync(join(tmpdir(), 'unity-styles-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  function module(name, members) {
    const file = join(dir, name);
    const entries = members.map(id => `<member name="${id.replace(':', ':UnityEngine.UIElements.')}" />`);
    writeFileSync(file, `<doc><members>${entries.join('')}</members></doc>`);
    return file;
  }

  const before = module('old.xml', ['P:IStyle.width', 'P:IStyle.old']);
  const after = module('new.xml', ['P:IStyle.rowGap', 'P:IStyle.width', 'P:IStyle.columnGap', 'P:IResolvedStyle.other', 'M:IStyle.Clear']);
  const compare = file => spawnSync(process.execPath, [script, before, file], { encoding: 'utf8' });
  const diff = compare(after);
  assert.equal(diff.status, 0, diff.stderr);
  assert.equal(diff.stdout, '- old\n+ columnGap\n+ rowGap\n');
  assert.equal(compare(before).stdout, '');
  assert.notEqual(compare(module('other.xml', ['P:IResolvedStyle.width'])).status, 0);
});
