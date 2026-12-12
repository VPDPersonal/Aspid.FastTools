import assert from 'node:assert/strict';
import test from 'node:test';
import { labelChanges, parseTitle } from './pr-metadata.mjs';

test('Dependabot titles and breaking titles use the same grammar as their labels', () => {
  assert.deepEqual(parseTitle('chore(deps): update cross-spawn to 7.1.2'), {
    errors: [], typeLabel: 'type: chore', breaking: false,
  });
  assert.deepEqual(parseTitle('fix!: remove a member'), { errors: [], typeLabel: 'type: fix', breaking: true });
  for (const title of ['not conventional', 'other: x', 'fix(other): x', 'docs: x.', 'fix: ' + 'x'.repeat(68)])
    assert.ok(parseTitle(title).errors.length, title);
});

test('label changes reconcile managed labels only and become a no-op on a second run', () => {
  const title = 'fix!: new behavior';
  const files = ['Website/docs/types.md', '.github/SECURITY.md', 'skills/example/AGENTS.md'];
  const current = ['no-changelog', 'unity-quick', 'dependencies', 'type: chore', 'area: ci', 'area: docs'];
  const { add, remove } = labelChanges(title, files, current);
  assert.deepEqual(add.sort(), ['area: claude', 'area: website', 'breaking-change', 'type: fix']);
  assert.deepEqual(remove.sort(), ['area: ci', 'type: chore']);
  assert.deepEqual(labelChanges(title, files, [...current.filter(l => !remove.includes(l)), ...add]), { add: [], remove: [] });
});

test('an unparseable title leaves title labels alone; removing a bang clears the breaking label', () => {
  const current = ['breaking-change', 'type: fix', 'area: ci'];
  assert.deepEqual(labelChanges('undecided', [], current), { add: [], remove: ['area: ci'] });
  assert.deepEqual(labelChanges('fix: decided', ['scripts/pr-metadata.mjs'], current), { add: [], remove: ['breaking-change'] });
});

test('branch prefixes are independent of allowed PR types and release versions', () => {
  for (const type of ['build', 'revert'])
    assert.match(parseTitle(`${type}(package): adjust release`).errors.join(), /Unknown type/);
  assert.deepEqual(parseTitle('chore(release): v1.0.0-rc.9').errors, []);
});
