// Review documented IStyle properties when upgrading Unity. Some properties are aliases or experimental.
// node scripts/compare-unity-styles.mjs <old UnityEngine.UIElementsModule.xml> <new UnityEngine.UIElementsModule.xml>
import { readFileSync } from 'node:fs';

function properties(file) {
  const xml = readFileSync(file, 'utf8');
  const names = new Set(Array.from(xml.matchAll(/<member\s+name="P:UnityEngine\.UIElements\.IStyle\.(\w+)"/g), match => match[1]));
  if (!names.size) throw new Error(`No IStyle properties found in ${file}. Use UnityEngine.UIElementsModule.xml.`);
  return names;
}

if (process.argv.length !== 4) {
  console.error('Usage: node scripts/compare-unity-styles.mjs <old-module.xml> <new-module.xml>');
  process.exit(1);
}

const before = properties(process.argv[2]);
const after = properties(process.argv[3]);
for (const name of [...before].sort()) if (!after.has(name)) console.log(`- ${name}`);
for (const name of [...after].sort()) if (!before.has(name)) console.log(`+ ${name}`);
