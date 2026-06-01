import sharp from 'sharp';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const input = join(root, 'public', 'ingamelogo.png');
const publicDir = join(root, 'public');

async function roundIcon(size, output) {
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="white"/>
    </svg>`
  );

  await sharp(input)
    .resize(size, size, { fit: 'cover' })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toFile(output);
}

await roundIcon(32, join(publicDir, 'favicon-32.png'));
await roundIcon(180, join(publicDir, 'apple-touch-icon.png'));
await roundIcon(512, join(publicDir, 'favicon.png'));

console.log('Dumaloq faviconlar yaratildi: favicon-32.png, favicon.png, apple-touch-icon.png');
