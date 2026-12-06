// Fotos quadradas 600x600 dos produtos na Digital Hub (mesmo estilo das capas: preto, moldura dourada, título vermelho).
// Uso: node digitalhub/gerar_fotos_produtos.js → digitalhub/fotos/*.png
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const { chromium } = require(path.join(R, 'ebooks-src', 'node_modules', 'playwright'));
const F = p => 'data:font/woff2;base64,' + fs.readFileSync(path.join(R, 'ebooks-src', 'fonts', p)).toString('base64');
const LOGO = 'data:image/webp;base64,' + fs.readFileSync(path.join(R, 'images', 'site', 'logo.webp')).toString('base64');
const FOTOS = [
  ['principal', 'APP + 11 GUIAS', 'Protocolo da Reconquista', 54],
  ['mensagens', 'EXTRA', 'Pack de Mensagens para Cada Situação', 44],
  ['antirecaida', 'EXTRA', 'Plano<br><span style="white-space:nowrap">Anti-Recaída</span>', 50],
  ['inesquecivel', 'DESAFIO 30 DIAS', 'Homem Inesquecível', 56],
  ['audio', '🎧 EM ÁUDIO', 'Protocolo em Áudio', 56],
  ['quimica', 'EXTRA', 'Química a Dois', 60],
  ['reencontro', 'EXTRA', 'Roteiro do Reencontro', 54],
];
const SO = process.argv.slice(2);
const html = (tag, titulo, fs_) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Cinzel;src:url(${F('cinzel-latin-700-normal.woff2')});font-weight:700}
@font-face{font-family:Cinzel;src:url(${F('cinzel-latin-400-normal.woff2')});font-weight:400}
html,body{margin:0;width:600px;height:600px;background:#050505;overflow:hidden}
.c{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#1f120b 0%,#050505 72%)}
.f{position:absolute;inset:26px;border:3px solid #b8893a;box-shadow:inset 0 0 0 8px #050505,inset 0 0 0 10px #6b4f22}
.cn{position:absolute;width:30px;height:30px;border:3px solid #d4a24a}
.tl{top:16px;left:16px;border-right:0;border-bottom:0}.tr{top:16px;right:16px;border-left:0;border-bottom:0}
.bl{bottom:16px;left:16px;border-right:0;border-top:0}.br{bottom:16px;right:16px;border-left:0;border-top:0}
.tag{position:absolute;top:10px;left:50%;transform:translateX(-50%);background:#050505;padding:5px 20px;border:2px solid #b8893a;white-space:nowrap;
  font:700 22px Cinzel;letter-spacing:.2em;color:#d4a24a}
.l{position:absolute;left:50%;top:78px;width:96px;transform:translateX(-50%);filter:drop-shadow(0 0 18px rgba(239,68,68,.6))}
.t{position:absolute;left:60px;right:60px;top:190px;height:250px;display:flex;align-items:center;justify-content:center;text-align:center;
  font:700 ${fs_}px/1.15 Cinzel;color:#e0242b;text-transform:uppercase;text-shadow:0 0 26px rgba(224,36,43,.35)}
.r{position:absolute;left:220px;right:220px;top:470px;height:2px;background:linear-gradient(90deg,transparent,#b8893a,transparent)}
.s{position:absolute;left:0;right:0;top:490px;text-align:center;font:400 20px Cinzel;letter-spacing:.12em;color:#c9a35a}
</style></head><body><div class="c"></div><div class="f"></div><div class="cn tl"></div><div class="cn tr"></div><div class="cn bl"></div><div class="cn br"></div>
<div class="tag">${tag}</div><img class="l" src="${LOGO}"><div class="t">${titulo}</div><div class="r"></div><div class="s">Protocolo da Reconquista</div></body></html>`;
(async () => {
  const out = path.join(__dirname, 'fotos'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 600, height: 600 } });
  for (const [slug, tag, t, s] of FOTOS) {
    if (SO.length && !SO.includes(slug)) continue;
    await p.setContent(html(tag, t, s)); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, slug + '.png') }); console.log('OK', slug);
  }
  await b.close();
})();
