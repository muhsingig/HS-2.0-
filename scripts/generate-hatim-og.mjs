/**
 * Generates a 1200x630 social share image for Hatim's portfolio.
 *   public/og-image.webp
 * Run: node scripts/generate-hatim-og.mjs
 */
import sharp from 'sharp';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const INK = '#1a1a1a';

const star = (cx, cy, r, op = 0.5) => {
    let d = '';
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 4;
        d += `M ${cx - Math.cos(a) * r} ${cy - Math.sin(a) * r} L ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r} `;
    }
    return `<path d="${d}" stroke="${INK}" stroke-width="3" opacity="${op}" stroke-linecap="round"/>`;
};

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#f4f1ea"/>
  <!-- wobbly sketch border -->
  <g stroke="${INK}" fill="none" stroke-linecap="round">
    <path d="M 44 40 Q 600 30 1158 42 L 1156 590 Q 600 600 46 588 Z" stroke-width="5"/>
    <path d="M 60 56 L 1142 60 L 1140 574 L 58 572 Z" stroke-width="2.5" opacity="0.55"/>
  </g>

  <text x="600" y="248" text-anchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs"
        font-family="Georgia, 'Times New Roman', serif" font-size="86" font-weight="700"
        fill="${INK}">HATIM SAMPALWALA</text>

  <text x="600" y="322" text-anchor="middle"
        font-family="Georgia, serif" font-size="40" fill="#444">Management &amp; Marketing Student</text>

  <text x="600" y="404" text-anchor="middle"
        font-family="'Courier New', monospace" font-size="30" fill="#666"
        letter-spacing="2">&lt; marketing • SEO • social media • ecommerce /&gt;</text>

  <line x1="430" y1="452" x2="770" y2="452" stroke="${INK}" stroke-width="2.5" opacity="0.4"/>

  <text x="600" y="510" text-anchor="middle"
        font-family="Georgia, serif" font-size="30" fill="#555">Mumbai, India</text>

  ${star(150, 150, 26)}
  ${star(1050, 140, 20)}
  ${star(120, 500, 18)}
  ${star(1075, 505, 24)}
  ${star(250, 300, 12, 0.35)}
  ${star(960, 320, 12, 0.35)}
</svg>`;

await sharp(Buffer.from(svg), { density: 96 })
    .flatten({ background: '#f4f1ea' })
    .webp({ quality: 90 })
    .toFile(resolve(ROOT, 'public/og-image.webp'));
console.log('  ✔ public/og-image.webp');
