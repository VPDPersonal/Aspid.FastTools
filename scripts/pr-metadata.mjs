// The read-only title check and the default-branch labeler use the same title grammar.
import { pathToFileURL } from 'node:url';

const TYPES = new Map(Object.entries({
  feat: 'type: feature', fix: 'type: fix', perf: 'type: performance', refactor: 'type: refactor',
  docs: 'type: documentation', test: 'type: test', chore: 'type: chore', ci: 'type: ci', style: 'type: style',
}));
const SCOPES = [
  'types', 'ids', 'enums', 'serialize-references', 'profiler-markers', 'visual-elements', 'serialized-property',
  'runtime', 'editor', 'generators', 'analyzers', 'samples', 'package',
  'website', 'docs', 'changelog', 'release', 'ci', 'github', 'skills', 'claude', 'deps',
];

export function parseTitle(title) {
  const match = /^([a-z]+)(?:\(([a-z0-9-]+)\))?(!)?: (.+)$/.exec(title);
  const errors = [];
  if (!match) errors.push('Title must be `type(scope): summary` (Conventional Commits).');
  else {
    const [, type, scope, , summary] = match;
    if (!TYPES.has(type)) errors.push(`Unknown type \`${type}\`; use one of: ${[...TYPES.keys()].join(', ')}.`);
    if (scope && !SCOPES.includes(scope)) errors.push(`Unknown scope \`${scope}\`; use one of: ${SCOPES.join(', ')} (or none).`);
    if (summary.endsWith('.')) errors.push('Summary has no trailing period.');
  }
  if (title.length > 72) errors.push(`Title is ${title.length} characters; keep it within 72.`);

  // An unparseable title says nothing about either label; an unknown type still has a parseable bang.
  return { errors, typeLabel: TYPES.get(match?.[1]), breaking: match ? Boolean(match[3]) : undefined };
}

const PKG = 'Aspid.FastTools/Packages/tech.aspid.fasttools/';
const AREAS = [
  [PKG + 'Runtime/', 'area: runtime'],
  [PKG + 'Editor/', 'area: editor'],
  [PKG + 'Tests/Editor/', 'area: editor'],
  [PKG + 'Samples~/', 'area: samples'],
  [PKG + 'README.md', 'area: docs'],
  ['Aspid.FastTools.Generators/', 'area: generator'],
  ['Aspid.FastTools.Analyzers/', 'area: analyzer'],
  ['DotnetTests/Yaml/', 'area: editor'],
  ['DotnetTests/Types/', 'area: editor'],
  ['Aspid.FastTools/Assets/DevTests~/', 'area: editor'],
  ['Aspid.FastTools/Assets/DevTools/', 'area: editor'],
  ['Aspid.FastTools/Assets/SampleTests~/', 'area: samples'],
  ['Website/', 'area: website'],
  ['Website/docs/', 'area: docs'],
  ['Website/tutorials/', 'area: docs'],
  ['Website/i18n/', 'area: docs'],
  ['Website/media/', 'area: docs'],
  ['README', 'area: docs'],
  ['CHANGELOG', 'area: docs'],
  ['.claude/', 'area: claude'],
  ['skills/', 'area: claude'],
  ['AGENTS.md', 'area: claude'],
  ['.github/', 'area: ci'],
  ['scripts/', 'area: ci'],
];

export function labelChanges(title, filenames, current) {
  const { typeLabel, breaking } = parseTitle(title);
  const managed = new Set(AREAS.map(([, label]) => label));
  const wanted = new Set();
  if (typeLabel) {
    for (const label of current) if (label.startsWith('type: ')) managed.add(label);
    wanted.add(typeLabel);
  }
  if (breaking !== undefined) managed.add('breaking-change');
  if (breaking) wanted.add('breaking-change');
  for (const filename of filenames) {
    if (filename === '.github/CONTRIBUTING.md' || filename === '.github/SECURITY.md') {
      wanted.add('area: docs');
      continue;
    }
    for (const [prefix, label] of AREAS) if (filename.startsWith(prefix)) wanted.add(label);
    if (filename.endsWith('/AGENTS.md')) wanted.add('area: claude');
  }
  return {
    add: [...wanted].filter(label => !current.includes(label)),
    remove: current.filter(label => managed.has(label) && !wanted.has(label)),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors } = parseTitle(process.argv[2] ?? '');
  if (process.argv.length !== 3) errors.push('Usage: node scripts/pr-metadata.mjs "<title>"');
  for (const error of errors) console.error(error);
  if (errors.length) process.exitCode = 1;
}
