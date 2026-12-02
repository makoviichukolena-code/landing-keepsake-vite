// npm run images — src-images/*.{png,jpg,webp} -> public/assets/images/<name>-<w>.{avif,webp,jpg}
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import { join, parse } from 'node:path';

const SRC = 'src-images';
const OUT = 'public/assets/images';
const WIDTHS = [400, 720]; // макс. ширина = ширина оригіналу (без апскейлу)

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

for (const file of files) {
  const { name } = parse(file);
  for (const w of WIDTHS) {
    const img = sharp(join(SRC, file)).resize({ width: w, withoutEnlargement: true });
    await Promise.all([
      img.clone().avif({ quality: 55 }).toFile(join(OUT, `${name}-${w}.avif`)),
      img.clone().webp({ quality: 78 }).toFile(join(OUT, `${name}-${w}.webp`)),
      img.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(join(OUT, `${name}-${w}.jpg`)),
    ]);
  }
  console.log('✓', name);
}
