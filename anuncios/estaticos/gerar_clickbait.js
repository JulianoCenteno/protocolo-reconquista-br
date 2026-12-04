// Criativos estáticos estilo nativo/clickbait (print, notificação, meme, enquete, lista).
// Gera feed 4:5 (1080x1350) e stories 9:16 (1080x1920). Uso: node anuncios/estaticos/gerar_clickbait.js
const fs = require('fs'), path = require('path');
const { chromium } = require(path.join(__dirname, '..', '..', 'ebooks-src', 'node_modules', 'playwright'));
const R = path.join(__dirname, '..', '..');
const F = p => 'data:font/woff2;base64,' + fs.readFileSync(path.join(R, 'ebooks-src', 'fonts', p)).toString('base64');
const IMG = p => 'data:image/png;base64,' + fs.readFileSync(path.join(R, p)).toString('base64');
const OUT = path.join(__dirname, 'saida_clickbait'); fs.mkdirSync(OUT, { recursive: true });

const FONTES = `@font-face{font-family:B;src:url(${F('bricolage-grotesque-latin-800-normal.woff2')});font-weight:800}
@font-face{font-family:I;src:url(${F('inter/Inter-Regular.woff2')});font-weight:400}
@font-face{font-family:I;src:url(${F('inter/Inter-SemiBold.woff2')});font-weight:600}
@font-face{font-family:I;src:url(${F('inter/Inter-Bold.woff2')});font-weight:700}
@font-face{font-family:I;src:url(${F('inter/Inter-ExtraBold.woff2')});font-weight:800}`;
const EMO = `"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji"`;

// Cada anúncio é um bloco 1080x1350 (.c). No stories ele fica centralizado sobre um fundo desfocado.
const ADS = {
  k1_print_nao_envia: { fundo: 'vsl/imagens/prq_02.png', c: `
    <div class="wa">
      <div class="top"><span class="vol">‹</span><div class="av">👩</div><div><b>Ela ❤️</b><small>visto por último hoje às 02:13</small></div></div>
      <div class="msgs">
        <div class="dia">HÁ 3 SEMANAS</div>
        <div class="b ela">a gente conversa outra hora<i>21:04</i></div>
        <div class="b eu">tá bom<i>21:09 ✓✓</i></div>
        <div class="dia">HOJE</div>
      </div>
      <div class="input"><div class="campo">oi, sumida 😅 tô com saudade… o que tá fazendo?<span class="cursor"></span></div><div class="env">➤</div></div>
      <div class="circulo"></div>
      <div class="seta">NÃO APERTA<br>ENVIAR</div>
    </div>` },
  k2_notificacao_visto: { fundo: 'vsl/v2/imagens/prq_08.png', c: `
    <div class="lock"><div class="bgimg" style="background-image:url(${IMG('vsl/v2/imagens/prq_08.png')})"></div>
      <div class="cad">🔒</div><div class="hora">02:13</div><div class="data">quinta-feira, 4 de dezembro</div>
      <div class="notif"><div class="ico">💬</div><div class="tx"><div class="l1"><b>Mensagens</b><span>agora</span></div><b>Ela ❤️</b><p>Você: oi, sumida… tô com saudade</p><p class="visto">✓✓ Visualizada · sem resposta</p></div></div>
      <div class="legenda"><b>Ela viu.</b><br>E não respondeu.<small>Antes de mandar a próxima, faça o teste de 1 minuto ↓</small></div>
    </div>` },
  k3_meme_textao: { fundo: 'anuncios/ilustrado/imagens/c1_04.png', c: `
    <div class="meme">
      <div class="q"><h2>O que você manda:</h2><div class="textao">eu sei que errei mas eu mudei, juro. só me dá mais uma chance, eu não paro de pensar em você, lembra daquela viagem? por favor me responde, eu prometo que dessa vez vai ser diferente, eu…<span>Ler mais</span></div></div>
      <div class="q"><h2>O que ela sente:</h2><div class="foto" style="background-image:url(${IMG('anuncios/ilustrado/imagens/c1_04.png')})"></div></div>
    </div>` },
  k4_enquete_fase: { fundo: 'anuncios/ilustrado/imagens/c1_05.png', c: `
    <div class="enq"><div class="bgimg" style="background-image:url(${IMG('anuncios/ilustrado/imagens/c1_05.png')})"></div>
      <div class="card"><h2>EM QUE FASE<br>ELA ESTÁ? 🤔</h2>
        <div class="op"><span>A</span>Visualiza e não responde</div>
        <div class="op"><span>B</span>Demora horas pra responder</div>
        <div class="op"><span>C</span>Responde seco, sem interesse</div>
        <p>Cada resposta é uma fase diferente.<br><b>Toque e descubra a dela em 1 minuto ↓</b></p></div>
    </div>` },
  k5_meme_47_vez: { fundo: 'vsl/v2/imagens/prq_08.png', c: `
    <div class="cap"><div class="bgimg" style="background-image:url(${IMG('vsl/v2/imagens/prq_08.png')});background-position:center 30%"></div>
      <div class="texto">eu às 2h da manhã relendo a conversa dela pela 47ª vez</div>
      <div class="rodape">tem um jeito certo de sair desse ciclo 👇</div>
    </div>` },
  k6_lista_3_mensagens: { fundo: 'anuncios/ilustrado/imagens/c4_02.png', c: `
    <div class="lista"><div class="alerta">⚠️ ATENÇÃO</div>
      <h2>3 MENSAGENS QUE FAZEM ELA <em>TE IGNORAR DE VEZ</em></h2>
      <div class="it"><span>1</span>“oi, sumida”</div>
      <div class="it"><span>2</span>“a gente precisa conversar”</div>
      <div class="it borr"><span>3</span><em class="blur">“eu só queria saber se você tá bem”</em></div>
      <div class="obs">↑ a 3ª quase todo homem manda</div>
      <div class="foto" style="background-image:url(${IMG('anuncios/ilustrado/imagens/c4_02.png')})"></div>
    </div>` },
};

const CSS = `${FONTES}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:I,${EMO},sans-serif;overflow:hidden;background:#000}
.c{position:absolute;left:0;width:1080px;height:1350px;overflow:hidden}
.bgimg{position:absolute;inset:0;background-size:cover;background-position:center}
/* K1 print */
.wa{position:absolute;inset:0;background:#0b141a;font-family:I,${EMO}}
.wa .top{display:flex;align-items:center;gap:22px;background:#1f2c34;padding:56px 36px 30px;color:#e9edef}
.wa .vol{font:400 70px I;color:#e9edef;margin-right:-6px}.wa .av{width:96px;height:96px;border-radius:50%;background:#2a3942;display:grid;place-items:center;font-size:58px}
.wa .top b{display:block;font:700 44px I}.wa .top small{font:400 30px I;color:#8696a0}
.wa .msgs{padding:40px 36px;display:flex;flex-direction:column;gap:22px}
.wa .dia{align-self:center;background:#182229;color:#8696a0;font:600 26px I;padding:10px 22px;border-radius:12px;letter-spacing:.06em}
.wa .b{max-width:72%;padding:20px 26px 34px;border-radius:18px;font:400 38px/1.3 I;color:#e9edef;position:relative}
.wa .b i{position:absolute;right:16px;bottom:8px;font:400 22px I;color:#8696a0;font-style:normal}
.wa .ela{background:#202c33;align-self:flex-start;border-top-left-radius:4px}.wa .eu{background:#005c4b;align-self:flex-end;border-top-right-radius:4px;padding-right:110px}
.wa .input{position:absolute;left:24px;right:24px;bottom:70px;display:flex;gap:16px;align-items:flex-end}
.wa .campo{flex:1;background:#2a3942;color:#e9edef;font:400 40px/1.3 I;padding:24px 30px;border-radius:44px}
.wa .cursor{display:inline-block;width:3px;height:44px;background:#00a884;vertical-align:middle;margin-left:4px}
.wa .env{width:104px;height:104px;border-radius:50%;background:#00a884;color:#fff;display:grid;place-items:center;font-size:48px}
.wa .circulo{position:absolute;left:4px;right:4px;bottom:36px;height:210px;border:10px solid #ff2d2d;border-radius:60% 40% 55% 45%/50% 60% 40% 50%;transform:rotate(-2deg);box-shadow:0 0 30px rgba(255,45,45,.4)}
.wa .seta{position:absolute;right:60px;bottom:320px;color:#ff2d2d;font:800 92px/0.95 B;text-align:right;transform:rotate(-6deg);text-shadow:0 4px 0 #000,0 0 30px rgba(0,0,0,.8)}
.wa .seta::after{content:"↓";position:absolute;right:120px;bottom:-110px;font-size:120px}
/* K2 lock */
.lock .bgimg{filter:blur(6px) brightness(.55);transform:scale(1.08)}
.lock .cad{position:absolute;top:70px;width:100%;text-align:center;font-size:40px}
.lock .hora{position:absolute;top:120px;width:100%;text-align:center;color:#fff;font:600 230px/1 I;letter-spacing:-.03em}
.lock .data{position:absolute;top:360px;width:100%;text-align:center;color:#fff;font:600 40px I;opacity:.9}
.lock .notif{position:absolute;left:44px;right:44px;top:470px;background:rgba(245,245,245,.82);backdrop-filter:blur(20px);border-radius:40px;padding:30px 34px;display:flex;gap:26px;color:#111;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.lock .ico{width:92px;height:92px;flex:none;border-radius:22px;background:#2ecc71;display:grid;place-items:center;font-size:52px}
.lock .l1{display:flex;justify-content:space-between;font:600 30px I;color:#555;margin-bottom:6px}.lock .l1 b{font-weight:600}
.lock .tx>b{font:700 40px I}.lock .tx p{font:400 38px/1.3 I;margin-top:4px}.lock .visto{color:#1d8ce0!important;font-weight:700!important}
.lock .legenda{position:absolute;left:60px;right:60px;bottom:90px;color:#fff;font:800 92px/1.02 B;text-shadow:0 4px 30px rgba(0,0,0,.6)}
.lock .legenda b{color:#ff4d4d}.lock .legenda small{display:block;margin-top:24px;font:600 38px/1.3 I;text-shadow:none;opacity:.95}
/* K3 meme */
.meme{position:absolute;inset:0;background:#fff;display:grid;grid-template-rows:1fr 1fr}
.meme .q{border-bottom:6px solid #111;padding:40px 50px;position:relative;overflow:hidden}
.meme h2{font:800 64px I;color:#111;margin-bottom:24px}
.meme .textao{background:#005c4b;color:#fff;font:400 34px/1.35 I;padding:26px 30px;border-radius:22px 22px 4px 22px;margin-left:120px}
.meme .textao span{display:block;color:#7fe0c9;font-weight:700;margin-top:8px}
.meme .foto{position:absolute;left:0;right:0;top:120px;bottom:0;background-size:118% auto;background-position:center 34%;background-repeat:no-repeat;background-color:#FAF7F2}
/* K4 enquete */
.enq .bgimg{filter:blur(3px) brightness(.85)}
.enq .card{position:absolute;left:70px;right:70px;top:150px;background:#fff;border-radius:40px;padding:50px 46px;box-shadow:0 30px 60px rgba(0,0,0,.35);text-align:center}
.enq h2{font:800 78px/1.02 B;color:#111;margin-bottom:34px}
.enq .op{display:flex;align-items:center;gap:22px;text-align:left;font:700 40px I;color:#111;background:#f1f1f3;border-radius:24px;padding:26px 28px;margin-top:18px}
.enq .op span{width:64px;height:64px;flex:none;border-radius:50%;background:linear-gradient(135deg,#ff4d4d,#c81e3a);color:#fff;display:grid;place-items:center;font:800 34px I}
.enq p{margin-top:32px;font:600 34px/1.35 I;color:#444}.enq p b{color:#c81e3a}
/* K5 legenda meme */
.cap .texto{position:absolute;left:60px;right:60px;top:90px;color:#fff;font:800 80px/1.1 I;text-align:center;-webkit-text-stroke:3px #000;paint-order:stroke fill;text-shadow:0 6px 0 #000}
.cap .rodape{position:absolute;left:60px;right:60px;bottom:90px;text-align:center;color:#fff;font:700 42px I;background:rgba(0,0,0,.55);padding:22px;border-radius:20px}
/* K6 lista */
.lista{position:absolute;inset:0;background:#111;padding:70px 64px;color:#fff}
.lista .alerta{display:inline-block;background:#ffcc00;color:#111;font:800 34px I;padding:10px 22px;border-radius:12px;letter-spacing:.06em}
.lista h2{font:800 86px/1.02 B;margin:26px 0 34px;text-transform:uppercase}.lista h2 em{font-style:normal;color:#ff4d4d}
.lista .it{display:flex;align-items:center;gap:26px;font:700 48px I;margin-top:22px}
.lista .it span{width:76px;height:76px;flex:none;border-radius:20px;background:#ff4d4d;display:grid;place-items:center;font:800 44px I}
.lista .blur{filter:blur(14px);font-style:normal}
.lista .obs{margin:16px 0 0 102px;color:#ffcc00;font:700 34px I}
.lista .foto{position:absolute;right:-40px;bottom:-60px;width:520px;height:620px;background-size:cover;background-position:center 30%;border-radius:30px;opacity:.95}
`;
const pagina = (ad, H) => {
  const top = H === 1350 ? 0 : (1920 - 1350) / 2;
  const fundo = H === 1350 ? '' : `<div class="bgimg" style="background-image:url(${IMG(ad.fundo)});filter:blur(40px) brightness(.45);transform:scale(1.2)"></div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}html,body{width:1080px;height:${H}px}</style></head><body>${fundo}<div class="c" style="top:${top}px">${ad.c}</div></body></html>`;
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [id, ad] of Object.entries(ADS)) for (const [H, suf] of [[1350, 'feed'], [1920, 'stories']]) {
    await p.setViewportSize({ width: 1080, height: H }); await p.setContent(pagina(ad, H)); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, `${id}_${suf}.png`) }); console.log('OK', id, suf);
  }
  await b.close();
})();
