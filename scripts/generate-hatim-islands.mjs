/**
 * Generates two blank hand-drawn floating islands (grassy top, rocky underside,
 * dangling roots, a blank hanging sign board) used by the About room's
 * Journey/Education milestones. All labels are rendered as 3D <Text> on top,
 * so the islands themselves carry no baked text.
 *
 *   public/textures/about/island_left.webp
 *   public/textures/about/island_right.webp
 *
 * Run: node scripts/generate-hatim-islands.mjs
 */
import sharp from 'sharp';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'public/textures/about');
const INK = '#1a1a1a';

// Deterministic pseudo-random so re-runs are stable
const rng = (seed) => () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
};

const grassBlades = (cx, topY, halfW, rand) => {
    let d = '';
    for (let x = cx - halfW; x < cx + halfW; x += 14) {
        const h = 14 + rand() * 22;
        const lean = (rand() - 0.5) * 12;
        d += `M ${x} ${topY} q ${lean} ${-h * 0.6} ${lean * 1.6} ${-h} `;
    }
    return `<path d="${d}" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
};

const rootStrands = (cx, baseY, halfW, rand) => {
    let d = '';
    for (let i = 0; i < 7; i++) {
        const sx = cx - halfW * 0.8 + rand() * halfW * 1.6;
        const len = 80 + rand() * 160;
        const sway = (rand() - 0.5) * 90;
        d += `M ${sx} ${baseY} C ${sx + sway * 0.3} ${baseY + len * 0.4}, ${sx + sway} ${baseY + len * 0.7}, ${sx + sway * 0.6} ${baseY + len} `;
    }
    return `<path d="${d}" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.8"/>`;
};

const islandSvg = (seed) => {
    const rand = rng(seed);
    const W = 1366, H = 720;
    const cx = W / 2;
    const topY = 300;       // grass line
    const halfW = 470;
    return `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <!-- grassy domed top -->
  <path d="M ${cx - halfW} ${topY}
           Q ${cx} ${topY - 70} ${cx + halfW} ${topY}
           Q ${cx + halfW + 30} ${topY + 40} ${cx + halfW - 60} ${topY + 70}
           L ${cx - halfW + 60} ${topY + 70}
           Q ${cx - halfW - 30} ${topY + 40} ${cx - halfW} ${topY} Z"
        fill="#ffffff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  ${grassBlades(cx, topY + 4, halfW - 30, rand)}
  <!-- rocky underside -->
  <path d="M ${cx - halfW + 60} ${topY + 64}
           L ${cx + halfW - 60} ${topY + 64}
           Q ${cx + halfW - 120} ${topY + 230} ${cx + 120} ${topY + 300}
           Q ${cx} ${topY + 350} ${cx - 90} ${topY + 290}
           Q ${cx - halfW + 110} ${topY + 240} ${cx - halfW + 60} ${topY + 64} Z"
        fill="#ffffff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <!-- rock hatch shading -->
  <path d="M ${cx - 230} ${topY + 150} l 60 40 M ${cx - 120} ${topY + 200} l 70 46
           M ${cx + 40} ${topY + 210} l 64 42 M ${cx + 170} ${topY + 150} l 56 38
           M ${cx - 60} ${topY + 120} l 50 34"
        stroke="${INK}" stroke-width="2.5" opacity="0.5" stroke-linecap="round"/>
  ${rootStrands(cx, topY + 300, 150, rand)}
  <!-- floating rubble -->
  <g stroke="${INK}" stroke-width="3" fill="none" opacity="0.7">
    <path d="M ${cx - 360} ${topY + 360} l 26 8 -10 24 -24 -10 z"/>
    <path d="M ${cx + 330} ${topY + 380} l 30 6 -8 26 -26 -10 z"/>
    <path d="M ${cx + 150} ${topY + 420} l 20 6 -6 18 -18 -8 z"/>
  </g>
  <!-- hanging sign board (blank — text drawn in 3D on top) -->
  <g stroke="${INK}" stroke-width="3" fill="none">
    <path d="M ${cx - 150} ${topY + 70} l -6 70" stroke-width="4"/>
    <path d="M ${cx + 150} ${topY + 70} l 6 70" stroke-width="4"/>
  </g>
  <rect x="${cx - 200}" y="${topY + 138}" width="400" height="120" rx="8"
        fill="#fdf6e9" stroke="${INK}" stroke-width="5"/>
  <rect x="${cx - 188}" y="${topY + 150}" width="376" height="96" rx="6"
        fill="none" stroke="${INK}" stroke-width="2.5" opacity="0.5"/>
</svg>`;
};

const write = async (svg, name) => {
    await sharp(Buffer.from(svg), { density: 96 })
        .webp({ quality: 92, alphaQuality: 90 })
        .toFile(resolve(OUT, name));
    console.log('  ✔', name);
};

console.log('Generating islands...');
await write(islandSvg(7), 'island_left.webp');
await write(islandSvg(42), 'island_right.webp');
console.log('Done.');
