// The skills CLI (lock format v1) hashes relative POSIX paths and file bytes in localeCompare order.
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, readdirSync, readlinkSync } from 'node:fs';
import { join } from 'node:path';

const gitSkills = ['asp-branch', 'asp-commit', 'asp-pr'];
const stat = path => lstatSync(path, { throwIfNoEntry: false });

function folderHash(folder) {
  const paths = [];
  function visit(dir) {
    for (const entry of readdirSync(join(folder, dir), { withFileTypes: true })) {
      const path = dir ? dir + '/' + entry.name : entry.name;
      if (entry.isDirectory()) {
        if (!['.git', 'node_modules'].includes(entry.name)) visit(path);
      } else if (entry.isFile()) paths.push(path);
      else throw new Error(`unexpected link or special file: ${path}`);
    }
  }
  visit('');
  const hash = createHash('sha256');
  for (const path of paths.sort((a, b) => a.localeCompare(b))) {
    hash.update(path);
    hash.update(readFileSync(join(folder, path)));
  }
  return hash.digest('hex');
}

export function checkInstallation(root, fail) {
  const link = join(root, '.agents/skills');
  if (!stat(link)?.isSymbolicLink() || readlinkSync(link) !== '../.claude/skills')
    fail('.agents/skills', 'expected a relative symlink to ../.claude/skills');
  if (!stat(join(root, '.claude/skills'))?.isDirectory())
    return fail('.claude/skills', 'missing shared skill directory');

  const file = 'skills-lock.json';
  let lock;
  try {
    lock = JSON.parse(readFileSync(join(root, file), 'utf8'));
  } catch (error) {
    return fail(file, error.message);
  }
  if (lock?.version !== 1 || !lock.skills || typeof lock.skills !== 'object' || Array.isArray(lock.skills))
    return fail(file, 'expected a v1 skills lock');
  for (const name of gitSkills) {
    const entry = lock.skills[name];
    if (entry?.source !== 'VPDPersonal/Aspid.AgentKit' || entry.sourceType !== 'github' ||
        entry.skillPath !== `asp-git/skills/${name}/SKILL.md`)
      fail(file, `missing or incorrect AgentKit source for ${name}`);
  }
  for (const [name, entry] of Object.entries(lock.skills)) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
      fail(file, `invalid skill name: ${name}`);
      continue;
    }
    const path = '.claude/skills/' + name;
    const folder = join(root, path);
    if (!stat(folder)?.isDirectory() || !stat(join(folder, 'SKILL.md'))?.isFile()) {
      fail(path, 'missing installed skill or SKILL.md');
      continue;
    }
    try {
      if (folderHash(folder) !== entry?.computedHash)
        fail(path, 'content differs from skills-lock.json. Reinstall from the source and verify the lock.');
    } catch (error) {
      fail(path, error.message);
    }
  }
}
