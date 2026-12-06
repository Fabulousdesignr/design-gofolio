// Generates lightweight WebP copies of the screenshots used by the homepage
// floating gallery and project scenes. The originals in public/images stay
// untouched (case study pages still use them).
//
// Run: npm run images
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = (file) => path.join(root, 'public', 'images', file);
const outDir = path.join(root, 'public', 'images', 'opt');

// [source file, output name, max width]
const JOBS = [
  ['Applyflow Dashboard.png', 'applyflow-dashboard', 1400],
  ['Applyflow AI Research.png', 'applyflow-research', 900],
  ['Applyflow Job Screen.png', 'applyflow-job', 1400],
  ['Adsight 1.png', 'adsight-1', 1400],
  ['Adsight 2.png', 'adsight-2', 1400],
  ['Moneylink Hero.png', 'moneylink-hero', 1400],
  ['Moneylink 1.png', 'moneylink-1', 1000],
  ['Moneylink 3.png', 'moneylink-3', 1000],
  ['Loodle Hero.png', 'loodle-hero', 1400],
  ['Loodle 2.png', 'loodle-2', 1000],
  ['AI playground/Virtual try-on.png', 'shyne-tryon', 1400],
  ['Shyne.png', 'shyne-africa', 1000],
  ['nuvotrain/workspace.png', 'nuvotrain', 1000],
  ['shove-hero.png', 'shove', 1000],
  ['Datewave Hero.png', 'datewave', 1000],
  ['Rivalens 1.png', 'rivalens', 1000],
  ['Maxmall Hero.png', 'maxmall', 1000],
  ['Hub360 4.png', 'hub360', 1000],
  ['velvet vine bakery.png', 'velvet-vine', 1000],
  ['My Image.png', 'portrait', 1200],
];

// Small versions for the floating gallery and project index, where cards
// display at roughly 200-520px. Smaller bitmaps keep decode and GPU upload
// cheap while the cards travel.
const THUMBS = [
  ['Applyflow Dashboard.png', 'applyflow-dashboard-sm', 820],
  ['Adsight 1.png', 'adsight-1-sm', 760],
  ['Moneylink 1.png', 'moneylink-1-sm', 560],
  ['Loodle Hero.png', 'loodle-hero-sm', 760],
  ['AI playground/Virtual try-on.png', 'shyne-tryon-sm', 820],
  ['nuvotrain/workspace.png', 'nuvotrain-sm', 480],
  ['shove-hero.png', 'shove-sm', 480],
  ['Applyflow AI Research.png', 'applyflow-research-sm', 420],
];

await mkdir(outDir, { recursive: true });

for (const [file, name, width] of [...JOBS, ...THUMBS]) {
  const out = path.join(outDir, `${name}.webp`);
  const info = await sharp(src(file))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(out);
  console.log(`${name}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)}KB`);
}
