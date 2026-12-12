// Compare immutable release snapshots without changing the checkout or contacting a remote.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const packagePath = 'Aspid.FastTools/Packages/tech.aspid.fasttools';
const generated = ['CHANGELOG.md', 'CHANGELOG.md.meta'];

const git = (...args) => execFileSync('git', args, { maxBuffer: 16 * 1024 * 1024 });
const show = ref => git('show', ref);
const resolve = ref => git('rev-parse', '--verify', '--end-of-options', ref).toString().trim();
const commit = ref => resolve(ref + '^{commit}');

function packageVersion(tree, version) {
  const actual = JSON.parse(show(tree + ':package.json')).version;
  if (actual !== version) throw new Error(`${tree}: package version is ${actual}, expected ${version}`);
}

function compareTrees(left, right, ...paths) {
  const diff = git('diff', '--no-ext-diff', '--no-renames', '--name-status', left, right, '--', ...paths).toString();
  if (diff) throw new Error(`Trees differ (${left}, ${right}):\n${diff.trimEnd()}`);
}

function skillTree(sha) {
  const tree = sha + ':skills';
  const folders = git('ls-tree', '-z', '-d', '--name-only', tree).toString().split('\0').filter(Boolean);
  if (!folders.length) throw new Error(`${tree} has no skill folders`);
  for (const folder of folders) {
    const file = git('ls-tree', '-z', tree, '--', folder + '/SKILL.md').toString();
    if (!/^100(?:644|755) blob /.test(file)) throw new Error(`${tree}/${folder} has no regular SKILL.md`);
  }
  return resolve(tree);
}

function generateChangelog(sha, version) {
  // Only run the local generator. An arbitrary ref must not supply executable code.
  const generator = readFileSync(new URL('./package-changelog.mjs', import.meta.url));
  if (!generator.equals(show(sha + ':scripts/package-changelog.mjs')))
    throw new Error(`Check the changelog generator for ${sha} before verifying with that revision`);
  const dir = mkdtempSync(join(tmpdir(), 'fasttools-verify-release-'));
  try {
    mkdirSync(join(dir, 'scripts'));
    mkdirSync(join(dir, packagePath), { recursive: true });
    writeFileSync(join(dir, 'scripts/package-changelog.mjs'), generator);
    writeFileSync(join(dir, 'CHANGELOG.md'), show(sha + ':CHANGELOG.md'));
    execFileSync(process.execPath, [join(dir, 'scripts/package-changelog.mjs'), 'v' + version]);
    return generated.map(file => readFileSync(join(dir, packagePath, file)));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function normalizeReleaseDate(markdown, version) {
  const prefix = `## [${version}] — `;
  const lines = markdown.toString('utf8').split('\n');
  const headings = lines.filter(line => line.startsWith(prefix));
  if (headings.length !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(headings[0].slice(prefix.length))) {
    throw new Error(`Expected one dated heading for ${version}`);
  }
  return lines.map(line => line === headings[0] ? prefix + '<release date>' : line).join('\n');
}

function verifyCandidate(version, uploaded, target) {
  const candidate = commit(uploaded);
  const release = commit(target);
  const a = resolve(candidate + ':' + packagePath);
  const b = resolve(release + ':' + packagePath);
  packageVersion(a, version);
  packageVersion(b, version);
  compareTrees(a, b);
  const [uploadedNotes, uploadedMeta] = generateChangelog(candidate, version);
  const [releaseNotes, releaseMeta] = generateChangelog(release, version);
  if (!uploadedMeta.equals(releaseMeta) ||
      normalizeReleaseDate(uploadedNotes, version) !== normalizeReleaseDate(releaseNotes, version)) {
    throw new Error('Generated package CHANGELOG or its .meta differs beyond the release date');
  }
  console.log(`Upload candidate ${candidate} matches ${release}, allowing the package CHANGELOG release date`);
}

function verifyPublished(version) {
  const preview = version.includes('-');
  const packageTag = 'refs/tags/' + (preview ? 'upm-preview/' : 'upm/') + version;
  const skillsTag = 'refs/tags/' + (preview ? 'skills-preview/' : 'skills/') + version;
  const release = commit('refs/tags/v' + version);
  const publishedPackage = commit(packageTag);
  const publishedSkills = commit(skillsTag);
  packageVersion(publishedPackage, version);
  compareTrees(release + ':' + packagePath, publishedPackage, ...generated.map(file => ':(exclude,top)' + file));
  const expected = generateChangelog(release, version);
  for (const [index, file] of generated.entries()) {
    if (!expected[index].equals(show(publishedPackage + ':' + file))) {
      throw new Error(`${packageTag}: ${file} differs from the release snapshot`);
    }
  }
  const actual = git('rev-parse', publishedSkills + '^{tree}').toString().trim();
  if (actual !== skillTree(release)) throw new Error(`${skillsTag}: skills tree differs from the release snapshot`);
  console.log(`Published package and skills match v${version} (${packageTag}, ${skillsTag})`);
}

try {
  const [mode, version, ...refs] = process.argv.slice(2);
  if (!/^\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?$/.test(version ?? '')) {
    throw new Error('Pass a release version without the leading v');
  }
  if (mode === 'candidate' && refs.length === 2) verifyCandidate(version, ...refs);
  else if (mode === 'published' && !refs.length) verifyPublished(version);
  else if (mode === 'skills' && refs.length === 1) {
    const candidate = commit(refs[0]);
    packageVersion(resolve(candidate + ':' + packagePath), version);
    console.log(skillTree(candidate));
  } else throw new Error('Usage: verify-release.mjs candidate <version> <upload-ref> <release-ref> | published <version> | skills <version> <release-ref>');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
