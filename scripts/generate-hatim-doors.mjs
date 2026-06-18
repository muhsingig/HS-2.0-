/**
 * Regenerates the entrance-door textures with MARKETING stickers
 * (Canva, Instagram, LinkedIn, Meta, Google, Semrush, SEO …) instead of
 * the original developer logos, keeping the hand-drawn wood-door look.
 *
 * Outputs (sketch + painted, identical so the hover reveal is seamless):
 *   public/textures/doors/door_left_sketch.webp   / _painted.webp
 *   public/textures/doors/door_right_sketch.webp  / _painted.webp
 *
 * Run: node scripts/generate-hatim-doors.mjs
 */
import sharp from 'sharp';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'public/textures/doors');
const INK = '#1a1a1a';
const W = 332, H = 848;

// ---- small helpers -------------------------------------------------------
// deterministic wobble so rebuilds are identical
let _s = 7;
const rnd = () => { _s = (_s * 9301 + 49297) % 233280; return _s / 233280; };
const j = (n) => (rnd() - 0.5) * n; // jitter

// wobbly rounded rectangle (hand-drawn)
const wRect = (x, y, w, h, sw, stroke = INK, fill = 'none') => {
    const r = 8;
    return `<rect x="${x + j(1.5)}" y="${y + j(1.5)}" width="${w}" height="${h}" rx="${r}" ry="${r}"
        fill="${fill}" stroke="${stroke}" stroke-width="${sw}"
        transform="rotate(${j(0.6)} ${x + w / 2} ${y + h / 2})"/>`;
};

// a peel-bordered sticker: white rough border + colored shape + content
const sticker = (cx, cy, w, h, rot, shape, bg, content, round = 14) => {
    const pad = 7;
    const inner = shape === 'circle'
        ? `<circle cx="${cx}" cy="${cy}" r="${w / 2}" fill="${bg}" stroke="${INK}" stroke-width="2.4"/>`
        : `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="${round}" ry="${round}" fill="${bg}" stroke="${INK}" stroke-width="2.4"/>`;
    const peel = shape === 'circle'
        ? `<circle cx="${cx}" cy="${cy}" r="${w / 2 + pad}" fill="#fdfdfb" stroke="${INK}" stroke-width="1.6" opacity="0.95"/>`
        : `<rect x="${cx - w / 2 - pad}" y="${cy - h / 2 - pad}" width="${w + pad * 2}" height="${h + pad * 2}" rx="${round + 5}" ry="${round + 5}" fill="#fdfdfb" stroke="${INK}" stroke-width="1.6" opacity="0.95"/>`;
    return `<g transform="rotate(${rot} ${cx} ${cy})">${peel}${inner}${content}</g>`;
};

const txt = (cx, cy, s, fill, weight = '700', family = 'Arial, Helvetica, sans-serif', extra = '') =>
    `<text x="${cx}" y="${cy}" font-family="${family}" font-size="${s}" font-weight="${weight}" fill="${fill}" text-anchor="middle" dominant-baseline="central" ${extra}>`;

// ---- brand stickers ------------------------------------------------------
const linkedIn = (cx, cy, sz) => sticker(cx, cy, sz, sz, j(5), 'rect', '#0A66C2',
    `${txt(cx, cy + 1, sz * 0.5, '#fff')}in</text>`, sz * 0.22);

const instagram = (cx, cy, sz) => {
    const r = sz * 0.27;
    return sticker(cx, cy, sz, sz, j(6), 'rect', 'url(#ig)',
        `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" rx="${r * 0.55}" fill="none" stroke="#fff" stroke-width="3"/>
         <circle cx="${cx}" cy="${cy}" r="${r * 0.5}" fill="none" stroke="#fff" stroke-width="3"/>
         <circle cx="${cx + r * 0.55}" cy="${cy - r * 0.55}" r="2.6" fill="#fff"/>`, sz * 0.28);
};

const canva = (cx, cy, sz) => sticker(cx, cy, sz, sz, j(5), 'circle', 'url(#canva)',
    `${txt(cx, cy + 1, sz * 0.26, '#fff', '700', 'Georgia, serif', 'font-style="italic"')}Canva</text>`);

const meta = (cx, cy, sz) => sticker(cx, cy, sz, sz, j(5), 'circle', '#ffffff',
    `<path d="M ${cx - sz * 0.32} ${cy} q ${sz * 0.16} ${-sz * 0.22} ${sz * 0.32} 0 q ${sz * 0.16} ${sz * 0.22} ${sz * 0.32} 0"
        fill="none" stroke="#0866FF" stroke-width="6" stroke-linecap="round"/>`);

const google = (cx, cy, sz) => sticker(cx, cy, sz, sz, j(5), 'circle', '#ffffff',
    `${txt(cx, cy + 1, sz * 0.62, '#4285F4', '700')}G</text>`);

const semrush = (cx, cy, sz) => sticker(cx, cy, sz, sz, j(5), 'circle', '#FF642D',
    `${txt(cx, cy + 1, sz * 0.3, '#fff')}Sr</text>`);

const badge = (cx, cy, sz, label, bg) => sticker(cx, cy, sz, sz, j(6), 'circle', bg,
    `${txt(cx, cy + 1, sz * 0.27, '#fff')}${label}</text>`);

// ---- the wood door -------------------------------------------------------
const woodGrain = () => {
    let g = '';
    for (let i = 0; i < 7; i++) {
        const x = 26 + i * 45 + j(6);
        g += `<path d="M ${x} 40 C ${x + j(10)} 250, ${x + j(10)} 560, ${x + j(8)} 810"
            fill="none" stroke="${INK}" stroke-width="0.8" opacity="0.18"/>`;
    }
    return g;
};

const handlePlate = (side) => {
    const x = side === 'left' ? 292 : 40;          // inner edge (where doors meet)
    const y = 452;
    return `<g>
        ${wRect(x - 12, y - 34, 24, 68, 2.2, INK, '#f3f1ec')}
        <circle cx="${x}" cy="${y - 4}" r="4.5" fill="none" stroke="${INK}" stroke-width="2"/>
        <path d="M ${x} ${y - 4} L ${x} ${y + 12}" stroke="${INK}" stroke-width="2"/>
    </g>`;
};

const doorSVG = (side, stickersTop, stickersBottom) => `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ig" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#FEDA75"/><stop offset="0.4" stop-color="#FA7E1E"/>
      <stop offset="0.7" stop-color="#D62976"/><stop offset="1" stop-color="#962FBF"/>
    </linearGradient>
    <linearGradient id="canva" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#00C4CC"/><stop offset="1" stop-color="#7D2AE8"/>
    </linearGradient>
  </defs>

  <!-- door face -->
  ${wRect(10, 16, W - 20, H - 32, 3.2, INK, '#ffffff')}
  ${woodGrain()}
  <!-- frame -->
  ${wRect(22, 28, W - 44, H - 56, 2.2)}
  <!-- top panel -->
  ${wRect(46, 60, W - 92, 392, 2.6)}
  ${wRect(52, 66, W - 104, 380, 1.2)}
  <!-- bottom panel -->
  ${wRect(46, 520, W - 92, 270, 2.6)}
  ${wRect(52, 526, W - 104, 258, 1.2)}

  ${handlePlate(side)}

  ${stickersTop}
  ${stickersBottom}
</svg>`;

// ---- compose both doors --------------------------------------------------
const leftDoor = doorSVG('left',
    // top panel: Canva + Instagram small, LinkedIn big
    canva(108, 150, 78) + instagram(224, 158, 78) + linkedIn(150, 320, 118),
    // bottom panel: content badge
    badge(150, 650, 110, 'SOCIAL', '#1D9E75'));

const rightDoor = doorSVG('right',
    // top panel: Meta + Google small, Semrush big
    meta(120, 150, 84) + google(228, 158, 78) + semrush(160, 322, 120),
    // bottom panel: SEO badge
    badge(150, 650, 110, 'SEO', '#EF9F27'));

async function render(svg, base) {
    const buf = await sharp(Buffer.from(svg), { density: 200 })
        .resize(W * 2, H * 2)
        .webp({ quality: 92, alphaQuality: 100 })
        .toBuffer();
    await sharp(buf).toFile(resolve(OUT, `${base}_sketch.webp`));
    await sharp(buf).toFile(resolve(OUT, `${base}_painted.webp`));
    console.log(`  ✔ ${base}_sketch.webp + _painted.webp`);
}

await render(leftDoor, 'door_left');
await render(rightDoor, 'door_right');
console.log('Done — entrance doors are now marketing-themed.');
