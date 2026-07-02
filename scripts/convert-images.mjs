import sharp from 'sharp';
import { readdirSync, statSync } from 'fs';
import { join, extname } from 'path';

const ROOT = 'C:/Users/qmeka/in-the-moment-photobooth/public/images';
const MIN_BYTES = 100 * 1024;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = walk(ROOT).filter((p) => {
  const ext = extname(p).toLowerCase();
  return ['.jpg', '.jpeg', '.png'].includes(ext) && statSync(p).size > MIN_BYTES;
});

let saved = 0;
for (const file of files) {
  const out = file.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  const before = statSync(file).size;
  await sharp(file)
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  const after = statSync(out).size;
  saved += before - after;
  console.log(
    `${file.replace(ROOT, '')}: ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB`
  );
}

// Social share card (JPG for maximum platform compatibility)
await sharp(join(ROOT, 'banner.png'))
  .resize(1200, 630, { fit: 'cover' })
  .jpeg({ quality: 82 })
  .toFile(join(ROOT, 'og-image.jpg'));
console.log('Created og-image.jpg (1200x630)');
console.log(`Total saved: ${(saved / 1024 / 1024).toFixed(1)}MB`);
