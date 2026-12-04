// Selo "60 dias de garantia" em PT-BR (dourado, no estilo do selo ES).
// Saídas: images/quiz-source/garantia.webp (fundo transparente) e vsl/imagens/garantia_card.png (1080x1920, fundo escuro)
const fs = require('fs'), path = require('path');
const { chromium } = require(path.join(__dirname, '..', 'ebooks-src', 'node_modules', 'playwright'));
const F = p => 'data:font/woff2;base64,' + fs.readFileSync(path.join(__dirname, '..', 'ebooks-src', 'fonts', p)).toString('base64');
const pts = [];
for (let i = 0; i < 64; i++) { const a = i * Math.PI / 32, r = i % 2 ? 228 : 250; pts.push((250 + r * Math.cos(a)).toFixed(1) + ',' + (250 + r * Math.sin(a)).toFixed(1)); }
const selo = `<svg viewBox="0 0 500 500" width="500" height="500" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1a8"/><stop offset=".35" stop-color="#e2b23c"/><stop offset=".7" stop-color="#a8741a"/><stop offset="1" stop-color="#f3d36b"/></linearGradient>
<radialGradient id="d"><stop offset="0" stop-color="#3a3a3a"/><stop offset="1" stop-color="#111"/></radialGradient>
<path id="arc" d="M 80 250 A 170 170 0 0 1 420 250"/></defs>
<polygon points="${pts.join(' ')}" fill="url(#g)"/>
<circle cx="250" cy="250" r="205" fill="url(#d)" stroke="url(#g)" stroke-width="10"/>
<circle cx="250" cy="250" r="150" fill="none" stroke="url(#g)" stroke-width="4"/>
<text font-family="Brico" font-weight="800" font-size="30" fill="url(#g)" letter-spacing="3"><textPath href="#arc" startOffset="50%" text-anchor="middle">SATISFAÇÃO GARANTIDA</textPath></text>
<text x="250" y="275" text-anchor="middle" font-family="Brico" font-weight="800" font-size="150" fill="url(#g)">60</text>
<text x="250" y="335" text-anchor="middle" font-family="Brico" font-weight="800" font-size="52" fill="url(#g)" letter-spacing="4">DIAS</text>
<text x="118" y="262" font-size="26" fill="url(#g)">★</text><text x="358" y="262" font-size="26" fill="url(#g)">★</text>
<path d="M 30 360 L 470 360 L 450 395 L 470 430 L 30 430 L 50 395 Z" fill="url(#g)"/>
<text x="250" y="408" text-anchor="middle" font-family="Brico" font-weight="800" font-size="36" fill="#1b1306" letter-spacing="2">DE GARANTIA</text></svg>`;
const base = (bg, w, h, s) => `<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Brico;src:url(${F('bricolage-grotesque-latin-800-normal.woff2')});font-weight:800}
html,body{margin:0;width:${w}px;height:${h}px;background:${bg};display:grid;place-items:center}svg{width:${s}px;height:${s}px;filter:drop-shadow(0 0 40px rgba(226,178,60,.35))}</style></head><body>${selo}</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setViewportSize({ width: 500, height: 500 }); await p.setContent(base('transparent', 500, 500, 480)); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, '_selo.png'), omitBackground: true });
  await p.setViewportSize({ width: 1080, height: 1920 }); await p.setContent(base('radial-gradient(circle at 50% 40%,#1c1508,#050505 65%)', 1080, 1920, 760)); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'imagens', 'garantia_card.png') });
  await b.close(); console.log('OK');
})();
