import fs from 'node:fs';
import path from 'node:path';

export function stagedDirectory(site, target, name) {
  const dir = target && path.resolve(target);
  const stage = dir && path.dirname(dir);
  if (!stage || path.dirname(stage) !== site || !/^\.api-generation-[a-zA-Z0-9]+$/.test(path.basename(stage))
    || path.basename(dir) !== name || !fs.lstatSync(stage, {throwIfNoEntry: false})?.isDirectory()) {
    throw new Error('Run the DocFX pipeline with npm run api.');
  }
  return dir;
}
