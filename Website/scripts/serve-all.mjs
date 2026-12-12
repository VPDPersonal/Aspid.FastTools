import {spawn, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import path from 'node:path';
import {setTimeout as wait} from 'node:timers/promises';
import {fileURLToPath} from 'node:url';

const script = fileURLToPath(import.meta.url);
const site = path.dirname(path.dirname(script));
const stateFile = path.join(site, '.serve-all.pid');
const portFile = path.join(site, '.serve-all.port');
const logFile = path.join(site, '.serve-all.log');
const host = '127.0.0.1';

function command(program, args) {
  return spawnSync(program, args, {cwd: site, encoding: 'utf8'}).stdout?.trim() ?? '';
}

function listeners(port) {
  return command('lsof', ['-nP', '-t', '-iTCP:' + port, '-sTCP:LISTEN'])
    .split(/\s+/).filter(Boolean).map(Number);
}

function serverArgs(file, port) {
  return [file, 'serve', '--host', host, '--port', String(port), '--no-open'];
}

const processInfo = pid => command('ps', ['-ww', '-p', String(pid), '-o', 'command=']);

function workingDirectory(pid) {
  const output = command('lsof', ['-a', '-p', String(pid), '-d', 'cwd', '-Fn']);
  return output.split('\n').find(line => line.startsWith('n'))?.slice(1);
}

export function stopOwnedServer(state, {file, directory, getCommand = processInfo, getDirectory = workingDirectory, signal = process.kill}) {
  const {pid, port} = state ?? {};
  if (!Number.isSafeInteger(pid) || pid <= 1 || !Number.isSafeInteger(port) || port < 1 || port > 65535) return false;
  const expected = [process.execPath, ...serverArgs(file, port)].join(' ');
  if (getCommand(pid) !== expected || getDirectory(pid) !== directory) return false;
  try {
    signal(pid, 'SIGTERM');
    return true;
  } catch (error) {
    if (error.code !== 'ESRCH') throw error;
    return false;
  }
}

export function choosePort(first, min, max, isInUse = port => listeners(port).length > 0) {
  const count = max - min + 1;
  for (let offset = 0; offset < count; offset++) {
    const port = min + (first - min + offset) % count;
    if (!isInUse(port)) return port;
  }
  throw new Error(`No free documentation port in ${min}–${max}.`);
}

export async function awaitReady({pid, port, url, getListeners = listeners, request = fetch, pause = wait, attempts = 30}) {
  for (let index = 0; index < attempts; index++) {
    if (getListeners(port).includes(pid)) {
      try {
        const response = await request(url, {signal: AbortSignal.timeout(1000)});
        await response.body?.cancel();
        if (response.ok) return;
      } catch {
        // Retry while the server is starting.
      }
    }
    if (index + 1 < attempts) await pause(1000);
  }
  throw new Error(`Documentation server did not become ready at ${url}. See ${logFile}.`);
}

function readState() {
  try {
    return JSON.parse(fs.readFileSync(stateFile, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT' || error instanceof SyntaxError) return null;
    throw error;
  }
}

async function main() {
  if (process.argv.length > 3 || (process.argv[2] && process.argv[2] !== '--stop')) {
    throw new Error('Usage: Website/scripts/serve-all.sh [--stop]');
  }
  const root = command('git', ['worktree', 'list', '--porcelain']).split('\n')[0].replace(/^worktree /, '');
  if (!root) throw new Error('Cannot determine the main checkout.');
  const mainSite = fs.realpathSync(path.join(root, 'Website'));
  // Keep the checkout path in argv even when its node_modules is a symlink.
  const bin = path.join(site, 'node_modules/@docusaurus/core/bin/docusaurus.mjs');
  const previous = readState();
  const owner = {file: bin, directory: site};
  const stopped = stopOwnedServer(previous, owner);
  fs.rmSync(stateFile, {force: true});
  fs.rmSync(portFile, {force: true});
  if (process.argv[2] === '--stop') {
    console.log(stopped ? 'Stopped this checkout’s documentation server.' : 'No server started by this checkout was found.');
    return;
  }
  if (site !== mainSite && !fs.existsSync(path.join(site, 'node_modules'))) {
    fs.symlinkSync(path.join(mainSite, 'node_modules'), path.join(site, 'node_modules'), 'dir');
  }
  createRequire(import.meta.url).resolve('@docusaurus/core/package.json');
  const lsof = spawnSync('lsof', ['-v'], {stdio: 'ignore'});
  if (lsof.error) throw lsof.error;

  const build = spawnSync('npm', ['run', 'build'], {cwd: site, stdio: 'inherit'});
  if (build.error) throw build.error;
  if (build.status !== 0) throw new Error('Documentation build failed.');

  const min = site === mainSite ? 3001 : 3200;
  const max = site === mainSite ? 3199 : 3999;
  const checksum = [...site].reduce((value, char) => (value * 31 + char.codePointAt(0)) >>> 0, 0);
  const first = site === mainSite ? min : min + checksum % (max - min + 1);
  const port = choosePort(first, min, max);
  const url = `http://${host}:${port}/Aspid.FastTools/`;
  const log = fs.openSync(logFile, 'w');
  let child;
  try {
    child = spawn(process.execPath, serverArgs(bin, port), {cwd: site, detached: true, stdio: ['ignore', log, log]});
    await new Promise((resolve, reject) => {
      child.once('spawn', resolve);
      child.on('error', reject);
    });
    child.unref();
    const state = {pid: child.pid, port};
    fs.writeFileSync(stateFile, JSON.stringify(state));
    try {
      await awaitReady({...state, url});
      fs.writeFileSync(portFile, `${port}\n`);
      console.log(`serving: ${url}  (ru: ${url}ru/)`);
    } catch (error) {
      stopOwnedServer(state, owner);
      fs.rmSync(stateFile, {force: true});
      throw error;
    }
  } finally {
    fs.closeSync(log);
  }
}

if (script === process.argv[1]) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
