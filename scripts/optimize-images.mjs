
import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'src/images';
const HEROES = new Set([
    'home-img.webp',
    'about-us-header.webp',
    'contact-header.webp',
    'why-choose-us.webp',
    'hot-and-cold-bg.webp',
    'footer-bghd-img.png',
]);

const files = await readdir(SRC);

for (const file of files) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    if (file === 'Logo-nobg.png') continue; // keep logo as-is

    const input = path.join(SRC, file);
    const output = path.join(SRC, file.replace(/\.(jpe?g|png)$/i, '.webp'));
    const maxWidth = HEROES.has(file) ? 1920 : 1000;

    const before = (await stat(input)).size;
    await sharp(input)
        .resize({ width: maxWidth, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(output);
    const after = (await stat(output)).size;

    console.log(
        `${file} -> ${path.basename(output)}  ${(before / 1048576).toFixed(2)} MB -> ${(after / 1048576).toFixed(2)} MB`
    );
}