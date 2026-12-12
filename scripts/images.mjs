// npm run images
// Keeps public/images/ in step with the IMAGES map in lib/momentia-data.ts.
//  - A real photo at photos-src/<key>.jpg|jpeg|png|webp is resized to 1920px wide WebP.
//  - A key with no photo and no image yet gets a labelled placeholder.
//  - PHOTOS.md is rewritten as the shot list.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const dataFile = path.join(root, 'lib/momentia-data.ts');
const outDir = path.join(root, 'public/images');
const srcDir = path.join(root, 'photos-src');
const stateFile = path.join(outDir, 'placeholders.json');

// Assets that are artwork, not photography: never replaced by a placeholder.
const ARTWORK = new Set(['momentia_emblem']);

const keys = [...fs.readFileSync(dataFile, 'utf8').matchAll(/^\s+([a-z_]+): '\/images\/\1\.webp'/gm)].map((m) => m[1]);
const placeholders = new Set(fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : []);

const human = (k) => k.replace(/^(decor|blossom|card|corp|promise)_/, '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

function findSource(key) {
  for (const ext of ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG']) {
    const p = path.join(srcDir, `${key}.${ext}`);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function photoSvg(key) {
  const label = human(key);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200" viewBox="0 0 1600 1200">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7a5262"/><stop offset=".55" stop-color="#4a2f45"/><stop offset="1" stop-color="#2D1B30"/>
    </linearGradient>
    <radialGradient id="glow" cx=".72" cy=".3" r=".6">
      <stop offset="0" stop-color="#BFA87A" stop-opacity=".35"/><stop offset="1" stop-color="#BFA87A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1600" height="1200" fill="url(#g)"/>
  <rect width="1600" height="1200" fill="url(#glow)"/>
  <g fill="none" stroke="#D4A0A7" stroke-opacity=".28" stroke-width="2">
    <circle cx="1180" cy="360" r="120"/><circle cx="1180" cy="360" r="190"/><circle cx="1180" cy="360" r="260"/>
  </g>
  <text x="800" y="590" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="64" fill="#FDFAF6" fill-opacity=".92">${label}</text>
  <text x="800" y="640" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" letter-spacing="5" fill="#BFA87A">PHOTO PLACEHOLDER · ${key}</text>
</svg>`;
}

function branchSvg() {
  const blossoms = [[300, 420], [470, 300], [640, 250], [820, 270], [560, 520], [760, 430], [960, 360], [380, 640], [1040, 520]]
    .map(([x, y], i) => {
      const r = 26 + (i % 3) * 8;
      const petals = [0, 72, 144, 216, 288].map((a) => {
        const rad = (a * Math.PI) / 180;
        return `<ellipse cx="${x + Math.cos(rad) * r * 0.7}" cy="${y + Math.sin(rad) * r * 0.7}" rx="${r * 0.62}" ry="${r * 0.42}" transform="rotate(${a} ${x + Math.cos(rad) * r * 0.7} ${y + Math.sin(rad) * r * 0.7})" fill="#D4A0A7" fill-opacity=".85"/>`;
      }).join('');
      return petals + `<circle cx="${x}" cy="${y}" r="${r * 0.22}" fill="#9E4B5E"/>`;
    }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
  <g fill="none" stroke="#6b4a3a" stroke-linecap="round">
    <path d="M40 1160 C 220 900, 300 640, 520 480 S 900 300, 1100 360" stroke-width="16"/>
    <path d="M330 760 C 360 640, 420 560, 470 300" stroke-width="9"/>
    <path d="M560 470 C 620 380, 700 300, 820 270" stroke-width="8"/>
    <path d="M700 400 C 820 420, 900 470, 1040 520" stroke-width="7"/>
    <path d="M520 480 C 470 560, 430 600, 380 640" stroke-width="7"/>
  </g>${blossoms}
</svg>`;
}

fs.mkdirSync(outDir, { recursive: true });
let real = 0, made = 0;
for (const key of keys) {
  const out = path.join(outDir, `${key}.webp`);
  const src = findSource(key);
  if (src) {
    if (!fs.existsSync(out) || placeholders.has(key) || fs.statSync(src).mtimeMs > fs.statSync(out).mtimeMs) {
      await sharp(src).rotate().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
      console.log(`photo   ${key}`);
    }
    placeholders.delete(key);
    real++;
    continue;
  }
  if (ARTWORK.has(key)) continue;
  if (!fs.existsSync(out)) {
    const svg = key === 'blossom_corner_branch' ? branchSvg() : photoSvg(key);
    await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile(out);
    placeholders.add(key);
    made++;
  }
}
fs.writeFileSync(stateFile, JSON.stringify([...placeholders].sort(), null, 2) + '\n');

// Shot list: where each key is used.
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p); else if (/\.(tsx?|mdx?)$/.test(e.name)) files.push(p);
});
['app', 'components', 'lib'].forEach((d) => walk(path.join(root, d)));
const sources = files.map((f) => [path.relative(root, f).split(path.sep).join("/"), fs.readFileSync(f, "utf8")]);
const lines = keys.map((k) => {
  const where = sources.filter(([, s]) => s.includes(`IMAGES.${k}`)).map(([f]) => f).join(', ') || '—';
  const status = ARTWORK.has(k) ? 'artwork' : placeholders.has(k) ? '**placeholder**' : 'real';
  return `| \`${k}\` | ${status} | ${where} |`;
});
const todo = keys.filter((k) => placeholders.has(k)).length;
fs.writeFileSync(path.join(root, 'PHOTOS.md'), `# Photo shot list

Generated by \`npm run images\`. ${todo} of ${keys.length} images are still placeholders.

To use a real photo, save it as \`photos-src/<name>.jpg\` (or .png / .webp) and run \`npm run images\`.
Landscape photos at least 1920px wide work best; they are resized and converted to WebP.

| Name | Status | Used in |
|---|---|---|
${lines.join('\n')}
`);
console.log(`images: ${keys.length} keys, ${real} real, ${made} new placeholders, ${todo} placeholders remaining`);
