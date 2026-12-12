import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const script = fileURLToPath(import.meta.url);
const siteDir = path.dirname(path.dirname(script));

function runCommand(command, args, cwd) {
  const result = spawnSync(command, args, {cwd, stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed (${result.signal ?? result.status}).`);
  }
}

function currentApiHasLocalChanges(site) {
  const result = spawnSync('git', ['status', '--porcelain', '--untracked-files=all', '--ignored=matching', '--', 'api'], {
    cwd: site,
    encoding: 'utf8',
  });
  // Without Git evidence, keep the previous directory as well.
  return result.status !== 0 || Boolean(result.stdout.trim());
}

function sameTree(left, right) {
  const entries = fs.readdirSync(left, {withFileTypes: true});
  if (entries.length !== fs.readdirSync(right).length) return false;
  return entries.every(entry => {
    const a = path.join(left, entry.name);
    const b = path.join(right, entry.name);
    const other = fs.lstatSync(b, {throwIfNoEntry: false});
    if (entry.isDirectory() && other?.isDirectory()) return sameTree(a, b);
    return entry.isFile() && other?.isFile() && fs.readFileSync(a).equals(fs.readFileSync(b));
  });
}

export function generateApi(site, run = runCommand) {
  const stage = fs.mkdtempSync(path.join(site, '.api-generation-'));
  const configDir = path.join(site, 'docfx');
  const configFile = path.join(configDir, `${path.basename(stage)}.json`);
  const projects = path.join(stage, 'projects');
  const output = path.join(stage, 'output');
  const current = path.join(site, 'api');
  const backup = path.join(stage, 'previous');
  let preserveBackup = false;

  try {
    const config = JSON.parse(fs.readFileSync(path.join(configDir, 'docfx.json'), 'utf8'));
    for (const target of config.metadata) {
      target.dest = path.relative(configDir, output);
      for (const source of target.src) source.src = path.relative(configDir, projects);
    }
    fs.writeFileSync(configFile, JSON.stringify(config));

    run(process.execPath, ['scripts/docfx-projects.mjs', projects], site);
    run('docfx', ['metadata', configFile], site);
    run(process.execPath, ['scripts/docfx-postprocess.mjs', output], site);

    if (!fs.existsSync(path.join(output, 'sidebar.js')) || !fs.readdirSync(output).some(file => file.endsWith('.md'))) {
      throw new Error('API generation produced no Markdown or no sidebar. Website/api/ was preserved.');
    }

    const hasCurrent = fs.existsSync(current);
    if (hasCurrent && sameTree(current, output)) return;
    const keepPrevious = hasCurrent && currentApiHasLocalChanges(site);
    if (hasCurrent) fs.renameSync(current, backup);
    try {
      fs.renameSync(output, current);
    } catch (error) {
      if (fs.existsSync(backup)) {
        try {
          fs.renameSync(backup, current);
        } catch {
          preserveBackup = true;
          throw new Error(`Cannot restore Website/api/. Its previous contents are at ${backup}.`, {cause: error});
        }
      }
      throw error;
    }
    if (keepPrevious) {
      preserveBackup = true;
      fs.rmSync(projects, {recursive: true, force: true});
      console.log(`Previous API with local changes saved at ${backup}.`);
    }
  } finally {
    fs.rmSync(configFile, {force: true});
    if (!preserveBackup) fs.rmSync(stage, {recursive: true, force: true});
  }
}

if (script === process.argv[1]) {
  try {
    generateApi(siteDir);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
