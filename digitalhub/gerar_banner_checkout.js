// Banner do topo do checkout Digital Hub: 1200x400 (renderizado em 2x = 2400x800).
// Uso: node digitalhub/gerar_banner_checkout.js → digitalhub/banner_checkout.png / .jpg
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const { chromium } = require(path.join(R, 'ebooks-src', 'node_modules', 'playwright'));
const b64 = (p, m) => `data:${m};base64,` + fs.readFileSync(path.join(R, p)).toString('base64');
const F = p => b64('ebooks-src/fonts/' + p, 'font/woff2');
const fonts = fs.readdirSync(path.join(R, 'ebooks-src', 'fonts'));
const pick = re => fonts.find(f => re.test(f));
const BRIC = 'bricolage-grotesque-latin-800-normal.woff2', INTER = 'inter/Inter-Bold.woff2', INTERM = 'inter/Inter-SemiBold.woff2';
const APRES = b64('vsl/imagens/prq_00.png', 'image/png');
const TELA = b64('vsl/app_telas/02_inicio.png', 'image/png');
const CAPAS = [1, 2, 4, 5].map(i => b64(`vsl/capas/bono-${i}.png`, 'image/png'));
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:B;src:url(${F(BRIC)})}
@font-face{font-family:I;src:url(${F(INTER)});font-weight:700}@font-face{font-family:I;src:url(${F(INTERM)});font-weight:500}
html,body{margin:0;width:1200px;height:400px;overflow:hidden;background:#070707}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse 60% 90% at 62% 50%,#2a0d0d 0%,#0a0606 55%,#050505 100%)}
.ap{position:absolute;left:-10px;top:0;height:400px;width:330px;background:url(${APRES}) 50% 18%/cover;
  -webkit-mask-image:linear-gradient(90deg,#000 62%,transparent 100%)}
.tx{position:absolute;left:300px;top:50px;width:600px}
.tag{display:inline-block;font:700 15px I;letter-spacing:.16em;color:#f3c66b;border:1.5px solid #b8893a;border-radius:99px;padding:7px 16px;background:rgba(0,0,0,.4)}
h1{margin:14px 0 0;font:800 47px/1.02 B;color:#fff;letter-spacing:-.01em}
h1 span{color:#ef3b3b}
p{margin:12px 0 0;font:500 19px/1.3 I;color:#e8dccb}
.ch{display:flex;gap:10px;margin-top:22px}
.c{font:700 15px I;color:#fff;background:rgba(255,255,255,.06);border:1.5px solid rgba(243,198,107,.55);border-radius:12px;padding:9px 13px;white-space:nowrap}
.c b{color:#f3c66b}
.cv{position:absolute;width:118px;border-radius:6px;box-shadow:0 10px 26px rgba(0,0,0,.7);border:1px solid #3a2a12}
.ph{position:absolute;left:1012px;top:22px;width:168px;height:356px;border-radius:26px;background:#111;border:5px solid #2b2b2b;
  box-shadow:0 0 0 1.5px #555,0 20px 50px rgba(0,0,0,.8),0 0 60px rgba(239,59,59,.25);overflow:hidden}
.ph img{width:100%;display:block}
</style></head><body><div class="bg"></div><div class="ap"></div>
<img class="cv" src="${CAPAS[0]}" style="left:878px;top:58px;transform:rotate(-11deg)">
<img class="cv" src="${CAPAS[1]}" style="left:900px;top:200px;transform:rotate(-5deg)">
<img class="cv" src="${CAPAS[2]}" style="left:930px;top:120px;transform:rotate(-2deg);display:none">
<img class="cv" src="${CAPAS[3]}" style="left:1090px;top:400px;display:none">
<div class="ph"><img src="${TELA}"></div>
<div class="tx"><div class="tag">VOCÊ ESTÁ A 1 PASSO</div>
<h1>O passo a passo para<br><span>agir certo com ela</span></h1>
<p>Rota de 15 dias no app + botão 🆘 para os momentos de impulso + 11 guias</p>
<div class="ch"><div class="c">⚡ Acesso na hora</div><div class="c">📱 No celular</div><div class="c">🛡️ Garantia <b>60 dias</b></div></div></div>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 400 }, deviceScaleFactor: 2 });
  await p.setContent(html); await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(__dirname, 'banner_checkout.png') });
  await p.screenshot({ path: path.join(__dirname, 'banner_checkout.jpg'), type: 'jpeg', quality: 88 });
  await b.close(); console.log('OK', BRIC, INTER);
})();
