/**
 * Two small marketing fixes:
 *  1. Studio corridor door — replace the TikTok icon with LinkedIn (the key
 *     professional channel) by compositing a sticker onto drzwisocial(.webp).
 *  2. End-of-hall decal — replace the `while(true){ explore(); }` developer
 *     code with a marketing mantra in the same hand-written spirit.
 *
 * Run: node scripts/generate-hatim-studio-motto.mjs
 */
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const INK = '#1a1a1a';

// ---------- 1. LinkedIn sticker over the Studio door's TikTok ----------
const liSize = 470;
const c = liSize / 2;
const liSvg = `
<svg width="${liSize}" height="${liSize}" viewBox="0 0 ${liSize} ${liSize}" xmlns="http://www.w3.org/2000/svg">
  <!-- large white peel halo to fully cover the pencil-shaded TikTok beneath -->
  <rect x="35" y="35" width="400" height="400" rx="82" fill="#fdfdfb" stroke="${INK}" stroke-width="4" transform="rotate(-4 ${c} ${c})"/>
  <rect x="72" y="72" width="326" height="326" rx="60" fill="#0A66C2" stroke="${INK}" stroke-width="5" transform="rotate(-4 ${c} ${c})"/>
  <text x="${c}" y="${c + 18}" font-family="Arial, Helvetica, sans-serif" font-size="185" font-weight="700"
        fill="#fff" text-anchor="middle" dominant-baseline="central" transform="rotate(-4 ${c} ${c})">in</text>
</svg>`;

const STUDIO_DIR = resolve(ROOT, 'public/textures/corridor/doors');
// TikTok sits mid-upper-panel on the 1024x2048 door; center the badge on it.
const liTop = 580, liLeft = 355;

const liPng = await sharp(Buffer.from(liSvg)).resize(liSize, liSize).png().toBuffer();
for (const file of ['drzwisocial.webp', 'drzwisocial_painted.webp']) {
    const src = resolve(STUDIO_DIR, file);
    const srcBuf = readFileSync(src); // read bytes first so no file handle is held during write
    const out = await sharp(srcBuf)
        .composite([{ input: liPng, top: liTop, left: liLeft }])
        .webp({ quality: 92, alphaQuality: 100 })
        .toBuffer();
    writeFileSync(src, out);
    console.log(`  ✔ ${file} — TikTok → LinkedIn`);
}

// ---------- 2. Marketing mantra replacing while(true){ explore(); } ----------
const W = 1249, H = 624;
const handFont = "'Ink Free', 'Segoe Script', 'Comic Sans MS', cursive";
const line = (y, t) =>
    `<text x="90" y="${y}" font-family="${handFont}" font-size="150" font-weight="700"
        fill="${INK}" text-anchor="start">${t}</text>`;
const mottoSvg = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  ${line(150, 'create.')}
  ${line(330, 'connect.')}
  ${line(510, 'convert.')}
</svg>`;

await sharp(Buffer.from(mottoSvg), { density: 200 })
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(resolve(ROOT, 'public/textures/corridor/decorations/while_true_loop.webp'));
console.log('  ✔ while_true_loop.webp → "create. connect. convert."');
console.log('Done.');
