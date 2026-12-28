/**
 * Shrinks any oversized JPEG/PNG under public/images/ in place, so a photo
 * straight off a camera doesn't ship at 6000px. Run: npm run photos
 */
import { readdir, stat, rename, unlink } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const MAX = 2000;       // longest side, in pixels
const QUALITY = 82;
const ROOT = 'public/images';

const files = [];
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (/\.(jpe?g|png)$/i.test(e.name)) files.push(p);
  }
}
await walk(ROOT);

let touched = 0;
for (const file of files) {
  const before = (await stat(file)).size;
  const image = sharp(file, { failOn: 'none' }).rotate();   // honour EXIF orientation
  const { width = 0, height = 0 } = await image.metadata();
  if (Math.max(width, height) <= MAX && before < 600_000) continue;

  const tmp = file + '.tmp' + extname(file);
  await image
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
    [/\.png$/i.test(file) ? 'png' : 'jpeg']({ quality: QUALITY, mozjpeg: true })
    .toFile(tmp);

  const after = (await stat(tmp)).size;
  if (after < before) {
    await unlink(file);
    await rename(tmp, file);
    console.log(`${file}  ${(before / 1024) | 0}KB → ${(after / 1024) | 0}KB`);
    touched++;
  } else await unlink(tmp);
}
console.log(touched ? `optimized ${touched} file(s)` : 'nothing needed shrinking');
