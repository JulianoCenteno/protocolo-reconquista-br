// Gera as capas dos 7 bônus em PT-BR (mesmo padrão das capas ES: preto, moldura dourada, título vermelho).
// Uso: node vsl/gerar_capas_bonus.js  → vsl/capas/bono-N.png (800x1000) e images/bonos/bono-N.webp
const fs = require('fs'), path = require('path');
const { chromium } = require(path.join(__dirname, '..', 'ebooks-src', 'node_modules', 'playwright'));
const F = p => 'data:font/woff2;base64,' + fs.readFileSync(path.join(__dirname, '..', 'ebooks-src', 'fonts', p)).toString('base64');
const LOGO = 'data:image/webp;base64,' + fs.readFileSync(path.join(__dirname, '..', 'images', 'site', 'logo.webp')).toString('base64');
const CAPAS = [
  ['BÔNUS 1', 'Guia de Mensagens Estratégicas'],
  ['BÔNUS 2', 'O Que Fazer se Ela Te Bloqueou'],
  ['BÔNUS 3', 'Como Ler os Sinais de Interesse'],
  ['BÔNUS 4', 'Erros que Matam a Reconquista'],
  ['BÔNUS 5', 'Transformação Masculina'],
  ['BÔNUS 6', 'Intimidade e Conexão no Casal'],
  ['PRESENTE', 'Presente Surpresa'],
];
const html = (tag, titulo) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Cinzel;src:url(${F('cinzel-latin-700-normal.woff2')});font-weight:700}
@font-face{font-family:Cinzel;src:url(${F('cinzel-latin-400-normal.woff2')});font-weight:400}
html,body{margin:0;width:800px;height:1000px;background:#050505}
.c{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#1a0f0a 0%,#050505 70%);}
.f{position:absolute;inset:38px;border:3px solid #b8893a;box-shadow:inset 0 0 0 10px #050505,inset 0 0 0 12px #6b4f22}
.cn{position:absolute;width:40px;height:40px;border:3px solid #d4a24a}
.tl{top:26px;left:26px;border-right:0;border-bottom:0}.tr{top:26px;right:26px;border-left:0;border-bottom:0}
.bl{bottom:26px;left:26px;border-right:0;border-top:0}.br{bottom:26px;right:26px;border-left:0;border-top:0}
.tag{position:absolute;top:18px;left:50%;transform:translateX(-50%);background:#050505;padding:6px 26px;border:2px solid #b8893a;
  font:700 28px Cinzel;letter-spacing:.25em;color:#d4a24a}
.t{position:absolute;left:90px;right:90px;top:250px;height:360px;display:flex;align-items:center;justify-content:center;text-align:center;
  font:700 66px/1.18 Cinzel;color:#e0242b;text-transform:uppercase;text-shadow:0 0 30px rgba(224,36,43,.35)}
.s{position:absolute;left:0;right:0;top:640px;text-align:center;font:400 26px Cinzel;letter-spacing:.12em;color:#c9a35a}
.l{position:absolute;left:50%;top:720px;width:120px;transform:translateX(-50%);filter:drop-shadow(0 0 18px rgba(239,68,68,.6))}
.r{position:absolute;left:300px;right:300px;top:690px;height:2px;background:linear-gradient(90deg,transparent,#b8893a,transparent)}
</style></head><body><div class="c"></div><div class="f"></div><div class="cn tl"></div><div class="cn tr"></div><div class="cn bl"></div><div class="cn br"></div>
<div class="tag">${tag}</div><div class="t">${titulo}</div><div class="s">Protocolo da Reconquista</div><div class="r"></div><img class="l" src="${LOGO}"></body></html>`;
(async () => {
  const out = path.join(__dirname, 'capas'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 1000 } });
  for (let i = 0; i < CAPAS.length; i++) {
    await p.setContent(html(...CAPAS[i])); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, `bono-${i + 1}.png`) }); console.log('OK bono-' + (i + 1));
  }
  await b.close();
})();
