import sharp from 'sharp';
import { mkdir, readdir, rename, stat } from 'node:fs/promises';
import { join } from 'node:path';

// Keep the source PNGs in the repository, outside the deployed public tree.
// The site serves full-resolution WebP derivatives at the same dimensions.
const root = process.cwd();
const groups = [
  ['case-assets/roos-ruckus', () => true],
  ['case-assets/spearthrone', () => true],
  ['case-assets/keno', () => true],
  ["cases/Roo's Ruckus", (name) => name !== 'Cover.png'],
  ['cases/Spearthrone', () => true],
  ['cases/keno', () => true],
  ['cases/vivaro', (name) => name === 'Cover.png'],
  ['cases/balvoi/evidence', () => true],
];
const only = process.env.ONLY_GROUPS?.split(',');
let originalBytes = 0;
let outputBytes = 0;
for (const [group, include] of groups.filter(([group]) => !only || only.includes(group))) {
  const publicDir = join(root, 'public', group);
  const sourceDir = join(root, 'assets/case-originals', group);
  await mkdir(sourceDir, { recursive: true });
  const files = (await readdir(publicDir)).filter((name) => name.endsWith('.png') && include(name));
  for (const file of files) {
    const publicFile = join(publicDir, file);
    const sourceFile = join(sourceDir, file);
    await rename(publicFile, sourceFile);
  }
  for (const file of (await readdir(sourceDir)).filter((name) => name.endsWith('.png'))) {
    const sourceFile = join(sourceDir, file);
    const outputFile = join(publicDir, file.replace(/\.png$/, '.webp'));
    await sharp(sourceFile).webp({ quality: 94, effort: 3 }).toFile(outputFile);
    originalBytes += (await stat(sourceFile)).size;
    outputBytes += (await stat(outputFile)).size;
    console.log(`${group}/${file}: ${((await stat(sourceFile)).size / 1048576).toFixed(2)} → ${((await stat(outputFile)).size / 1048576).toFixed(2)} MB`);
  }
}
console.log(`Total: ${(originalBytes / 1048576).toFixed(1)} → ${(outputBytes / 1048576).toFixed(1)} MB`);
