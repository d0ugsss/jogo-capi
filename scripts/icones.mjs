// Gera os ícones PNG do app a partir de um SVG (rosto da Capi), com o Chromium do Playwright.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { writeFileSync } from 'node:fs';

const L = '#1E293B', P = '#B5835A', PE = '#946642';
const rosto = (escala) => `
<g transform="translate(256 262) scale(${escala}) translate(-100 -86)">
  <circle cx="62" cy="44" r="9" fill="${PE}" stroke="${L}" stroke-width="3"/>
  <circle cx="138" cy="44" r="9" fill="${PE}" stroke="${L}" stroke-width="3"/>
  <rect x="44" y="38" width="112" height="98" rx="42" fill="${P}" stroke="${L}" stroke-width="3"/>
  <path d="M50 66 C52 42 74 30 100 30 C126 30 148 42 150 66 C128 58 72 58 50 66 Z" fill="#FF6B6B" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M88 46 h24 M100 36 v21" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/>
  <rect x="60" y="86" width="80" height="46" rx="23" fill="${PE}" stroke="${L}" stroke-width="3"/>
  <ellipse cx="88" cy="99" rx="4.5" ry="3.2" fill="${L}" transform="rotate(-15 88 99)"/>
  <ellipse cx="112" cy="99" rx="4.5" ry="3.2" fill="${L}" transform="rotate(15 112 99)"/>
  <path d="M100 106 v4 M88 113 Q100 128 112 113 Z" fill="#7F1D1D" stroke="${L}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  <ellipse cx="62" cy="84" rx="7" ry="5" fill="#FF6B6B" opacity=".4"/>
  <ellipse cx="138" cy="84" rx="7" ry="5" fill="#FF6B6B" opacity=".4"/>
  <circle cx="75" cy="74" r="6.5" fill="${L}"/><circle cx="125" cy="74" r="6.5" fill="${L}"/>
  <circle cx="77.5" cy="72" r="2.2" fill="#fff"/><circle cx="127.5" cy="72" r="2.2" fill="#fff"/>
</g>`;
const svg = (escala, raio) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<rect width="512" height="512" rx="${raio}" fill="#14B8A6"/>${rosto(escala)}</svg>`;

const alvos = [
  ['public/icons/icon-192.png', 192, svg(2.55, 0)],
  ['public/icons/icon-512.png', 512, svg(2.55, 0)],
  ['public/icons/icon-maskable-512.png', 512, svg(1.9, 0)],
  ['public/icons/apple-touch-icon.png', 180, svg(2.35, 0)],
];
const b = await chromium.launch();
const pg = await b.newPage({ deviceScaleFactor: 1 });
for (const [arq, tam, s] of alvos) {
  await pg.setViewportSize({ width: tam, height: tam });
  await pg.setContent(`<html><body style="margin:0">${s.replace('width="512" height="512"', `width="${tam}" height="${tam}"`)}</body></html>`);
  writeFileSync(arq, await pg.screenshot({ type: 'png', omitBackground: false }));
  console.log('ok', arq);
}
writeFileSync('public/icons/icone.svg', svg(2.55, 96));
await b.close();
