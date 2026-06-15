/**
 * Generates the generic hand-drawn-style textures used by Hatim's portfolio:
 *  - public/textures/about/balloon_sketch.webp        (outline balloon, transparent bg)
 *  - public/textures/about/balloon_<color>_painted.webp (filled pastel balloons)
 *  - public/textures/gallery/cardfront(.painted).webp (experience card front)
 *  - public/textures/gallery/cardback(.painted).webp  (experience card back)
 *
 * Run with: node scripts/generate-hatim-textures.mjs
 */
import sharp from 'sharp';
import { mkdirSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_ABOUT = resolve(ROOT, 'public/textures/about');
const OUT_GALLERY = resolve(ROOT, 'public/textures/gallery');
mkdirSync(OUT_ABOUT, { recursive: true });
mkdirSync(OUT_GALLERY, { recursive: true });

const INK = '#1a1a1a';

// ---------------------------------------------------------------------------
// BALLOONS (640 x 1480, balloon in upper half, wavy string below)
// ---------------------------------------------------------------------------
const balloonSvg = ({ fill = null }) => {
    const fillAttr = fill ? `fill="${fill}"` : 'fill="none"';
    const sw = fill ? 10 : 12;
    return `
<svg width="640" height="1480" viewBox="0 0 640 1480" xmlns="http://www.w3.org/2000/svg">
  <!-- balloon body: overlapping wobbly ellipses for the sketch look -->
  <g stroke="${INK}" stroke-width="${sw}" stroke-linecap="round">
    <ellipse cx="320" cy="340" rx="262" ry="300" ${fillAttr} transform="rotate(-2 320 340)"/>
    <ellipse cx="324" cy="336" rx="255" ry="306" fill="none" transform="rotate(2.5 324 336)"/>
    <ellipse cx="316" cy="344" rx="268" ry="294" fill="none" opacity="0.55" transform="rotate(-5 316 344)"/>
  </g>
  ${fill ? '<ellipse cx="225" cy="215" rx="58" ry="92" fill="#ffffff" opacity="0.45" transform="rotate(18 225 215)"/>' : `
  <path d="M 190 165 Q 150 230 158 300" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.7"/>`}
  <!-- knot -->
  <path d="M 296 636 L 320 686 L 346 638 Q 321 622 296 636 Z" fill="${fill || '#ffffff'}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
  <!-- string -->
  <path d="M 321 690 C 268 830 372 950 304 1090 C 252 1200 360 1290 318 1432"
        stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M 323 692 C 274 828 376 952 310 1088" stroke="${INK}" stroke-width="4" fill="none" opacity="0.4" stroke-linecap="round"/>
</svg>`;
};

const BALLOON_COLORS = {
    red: '#f2a6a2',
    blue: '#a8c7e8',
    pink: '#f2b8d3',
    green: '#b5d9b0',
    yellow: '#f3df9d',
    purple: '#c8b3e0',
    teal: '#a3d8d2',
    orange: '#f4c39a',
    indigo: '#aab3e3',
    rose: '#eab6b0',
};

// ---------------------------------------------------------------------------
// EXPERIENCE CARDS (768 x 1024) — front: one big frame; back: frame + wide box
// Wobbly double-stroke rectangles mimic the template's sketch borders.
// ---------------------------------------------------------------------------
const wobblyRect = (x, y, w, h, sw = 5, opacity = 1) => `
  <g stroke="${INK}" stroke-width="${sw}" fill="none" stroke-linecap="round" opacity="${opacity}">
    <path d="M ${x - 4} ${y + 3} Q ${x + w / 2} ${y - 4}, ${x + w + 5} ${y + 2} L ${x + w - 2} ${y + h + 4} Q ${x + w / 2} ${y + h + 7}, ${x + 3} ${y + h - 2} Z"/>
    <path d="M ${x + 5} ${y - 3} L ${x + w - 6} ${y + 4} L ${x + w + 2} ${y + h - 3} L ${x - 2} ${y + h + 2} Z" opacity="0.6"/>
  </g>`;

const star = (cx, cy, r) => {
    let d = '';
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 4;
        d += `M ${cx - Math.cos(a) * r} ${cy - Math.sin(a) * r} L ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r} `;
    }
    return `<path d="${d}" stroke="${INK}" stroke-width="3.5" opacity="0.55" stroke-linecap="round"/>`;
};

const cardFrontSvg = (painted) => `
<svg width="768" height="1024" viewBox="0 0 768 1024" xmlns="http://www.w3.org/2000/svg">
  <rect width="768" height="1024" fill="#ffffff"/>
  ${painted ? '<rect x="56" y="56" width="656" height="912" fill="#fdf6e9" rx="6"/>' : ''}
  ${wobblyRect(36, 36, 696, 952, 6)}
  ${wobblyRect(56, 56, 656, 912, 4, 0.8)}
  ${painted ? '<rect x="78" y="430" width="612" height="120" fill="#eef3fa" opacity="0.9" rx="4"/>' : ''}
  <!-- divider lines framing the role block -->
  <path d="M 120 430 Q 384 418 648 428" stroke="${INK}" stroke-width="4" fill="none" opacity="0.65" stroke-linecap="round"/>
  <path d="M 132 552 Q 384 564 636 554" stroke="${INK}" stroke-width="4" fill="none" opacity="0.65" stroke-linecap="round"/>
  ${star(110, 130, 22)}
  ${star(660, 122, 16)}
  ${star(126, 880, 15)}
  ${star(648, 892, 21)}
</svg>`;

const cardBackSvg = (painted) => `
<svg width="768" height="1024" viewBox="0 0 768 1024" xmlns="http://www.w3.org/2000/svg">
  <rect width="768" height="1024" fill="#ffffff"/>
  ${painted ? '<rect x="64" y="64" width="640" height="470" fill="#fdf6e9" rx="6"/>' : ''}
  <!-- big frame: details area (top of card when flipped) -->
  ${wobblyRect(44, 44, 680, 510, 6)}
  ${wobblyRect(64, 64, 640, 470, 4, 0.75)}
  ${painted ? '<rect x="84" y="610" width="600 " height="180" fill="#eef7ee" opacity="0.9" rx="4"/>' : ''}
  <!-- wide box: skills area -->
  ${wobblyRect(64, 590, 640, 220, 5)}
  ${star(700, 580, 14)}
  ${star(70, 980, 16)}
</svg>`;

// ---------------------------------------------------------------------------
const writeWebp = async (svg, file, { transparent = false } = {}) => {
    const buf = Buffer.from(svg);
    let img = sharp(buf, { density: 96 });
    if (!transparent) img = img.flatten({ background: '#ffffff' });
    await img.webp({ quality: 92, alphaQuality: 90 }).toFile(file);
    console.log('  ✔', file.replace(ROOT, ''));
};

console.log('Generating balloons...');
await writeWebp(balloonSvg({}), resolve(OUT_ABOUT, 'balloon_sketch.webp'), { transparent: true });
for (const [name, color] of Object.entries(BALLOON_COLORS)) {
    await writeWebp(balloonSvg({ fill: color }), resolve(OUT_ABOUT, `balloon_${name}_painted.webp`), { transparent: true });
}

console.log('Generating experience cards...');
await writeWebp(cardFrontSvg(false), resolve(OUT_GALLERY, 'cardfront.webp'));
await writeWebp(cardFrontSvg(true), resolve(OUT_GALLERY, 'cardfront_painted.webp'));
await writeWebp(cardBackSvg(false), resolve(OUT_GALLERY, 'cardback.webp'));
await writeWebp(cardBackSvg(true), resolve(OUT_GALLERY, 'cardback_painted.webp'));

console.log('Done.');
