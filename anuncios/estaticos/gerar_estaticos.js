// Gera os criativos estáticos (feed 4:5 1080x1350 e stories 9:16 1080x1920) com texto nítido.
// Uso: node anuncios/estaticos/gerar_estaticos.js   → anuncios/estaticos/saida/*.png
const fs = require('fs'), path = require('path');
const { chromium } = require(path.join(__dirname, '..', '..', 'ebooks-src', 'node_modules', 'playwright'));
const R = path.join(__dirname, '..', '..');
const F = p => 'data:font/woff2;base64,' + fs.readFileSync(path.join(R, 'ebooks-src', 'fonts', p)).toString('base64');
const IMG = p => 'data:image/png;base64,' + fs.readFileSync(path.join(R, p)).toString('base64');
const OUT = path.join(__dirname, 'saida'); fs.mkdirSync(OUT, { recursive: true });

// tema: 'claro' (desenho em fundo creme: texto escuro) ou 'escuro' (foto: texto branco sobre degradê)
const ADS = [
  { id: 'e1_nao_mande', bg: 'anuncios/ilustrado/imagens/c1_02.png', tema: 'claro', pos: 'center 70%',
    tag: 'ATENÇÃO', h: 'NÃO MANDE <em>ISSO</em> PRA SUA EX',
    extra: `<div class="chat"><div class="bolha">oi, sumida 😊<br>tô com saudade… o que tá fazendo?<span class="hora">23:47 ✓✓</span></div><div class="x">✕</div></div>`,
    sub: 'Essa é a mensagem que mais faz ela se fechar.', cta: 'Descubra o que mandar no lugar' },
  { id: 'e2_qual_caso', bg: 'anuncios/ilustrado/imagens/c1_05.png', tema: 'claro', pos: 'center 75%',
    tag: 'TESTE RÁPIDO', h: 'QUAL É O <em>SEU</em> CASO?',
    extra: `<ul class="check"><li>Ela visualiza e não responde</li><li>Demora horas pra responder</li><li>Responde seco, sem interesse</li></ul>`,
    sub: 'Cada caso é uma fase diferente. Descubra a dela em 1 minuto.', cta: 'Fazer o diagnóstico grátis' },
  { id: 'e3_pov_2h', bg: 'vsl/imagens/prq_02.png', tema: 'escuro', pos: 'center 40%',
    tag: 'POV', h: '2H DA MANHÃ E VOCÊ ABRIU A CONVERSA DELA <em>DE NOVO</em>',
    sub: 'Antes de mandar, descubra se essa mensagem vai te aproximar ou te afastar.', cta: 'Fazer o diagnóstico grátis' },
  { id: 'e4_modo_protecao', bg: 'vsl/imagens/prq_04.png', tema: 'escuro', pos: 'center 55%',
    tag: 'O QUE ELA NÃO TE CONTA', h: 'ELA NÃO DEIXOU DE SENTIR. ELA ENTROU EM <em>MODO DE PROTEÇÃO.</em>',
    sub: 'E cada mensagem no impulso reforça essa proteção.', cta: 'Entenda em que fase ela está' },
  { id: 'e5_pare_de_rolar', bg: 'anuncios/ilustrado/imagens/c1_01.png', tema: 'escuro', pos: 'center',
    tag: 'LEIA ISSO', h: '<em>PARE DE ROLAR.</em> SE VOCÊS TERMINARAM FAZ POUCO TEMPO…',
    sub: 'O erro dos primeiros dias é tentar resolver tudo de uma vez. É isso que confirma pra ela que terminar foi certo.', cta: 'Fazer o diagnóstico grátis' },
  { id: 'e6_plano_15_dias', bg: 'vsl/imagens/prq_01_app.png', tema: 'escuro', pos: 'center 35%',
    tag: 'PROTOCOLO DA RECONQUISTA', h: 'O PLANO DE 15 DIAS PRA <em>PARAR DE ERRAR</em> COM ELA',
    extra: `<ul class="check ok"><li>Diagnóstico da fase dela</li><li>Mensagens prontas pra cada situação</li><li>Botão SOS contra a mensagem no impulso</li></ul><div class="preco">Comece pelo <b>teste grátis</b></div>`,
    sub: '', cta: 'Começar pelo diagnóstico grátis' },
];

const html = (ad, W, H) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:B;src:url(${F('bricolage-grotesque-latin-800-normal.woff2')});font-weight:800}
@font-face{font-family:B;src:url(${F('bricolage-grotesque-latin-700-normal.woff2')});font-weight:700}
@font-face{font-family:I;src:url(${F('inter/Inter-SemiBold.woff2')});font-weight:600}
@font-face{font-family:I;src:url(${F('inter/Inter-Bold.woff2')});font-weight:700}
@font-face{font-family:I;src:url(${F('inter/Inter-ExtraBold.woff2')});font-weight:800}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden;font-family:I,sans-serif}
.bg{position:absolute;inset:0;background:url(${IMG(ad.bg)}) ${ad.pos}/cover no-repeat}
.claro .veu{position:absolute;inset:0;background:linear-gradient(#FAF7F2 0%,#FAF7F2 ${H > 1500 ? 38 : 44}%,rgba(250,247,242,0) ${H > 1500 ? 56 : 64}%)}
.escuro .veu{position:absolute;inset:0;background:linear-gradient(rgba(5,5,8,.92) 0%,rgba(5,5,8,.78) ${H > 1500 ? 34 : 42}%,rgba(5,5,8,0) ${H > 1500 ? 58 : 66}%),linear-gradient(transparent 70%,rgba(5,5,8,.75))}
.box{position:absolute;left:64px;right:64px;top:${H > 1500 ? 110 : 64}px}
.tag{display:inline-block;font:800 26px I;letter-spacing:.14em;padding:10px 20px;border-radius:999px;margin-bottom:22px}
.claro .tag{background:#E0242B;color:#fff}.escuro .tag{background:rgba(239,68,68,.18);color:#FF8A8A;border:2px solid rgba(239,68,68,.6)}
h1{font:800 ${H > 1500 ? 92 : 84}px/1.02 B;letter-spacing:-.01em;text-transform:uppercase}
.claro h1{color:#141414}.escuro h1{color:#fff}
h1 em{font-style:normal;color:#E0242B}.escuro h1 em{color:#FF4D4D}
.sub{margin-top:22px;font:600 36px/1.3 I}.claro .sub{color:#3a3a3a}.escuro .sub{color:#e6e6e6}
.chat{position:relative;margin-top:30px;display:inline-block}
.bolha{background:#DCF8C6;color:#111;font:600 38px/1.3 I;padding:22px 28px 30px;border-radius:24px 24px 6px 24px;box-shadow:0 6px 20px rgba(0,0,0,.15);position:relative}
.hora{display:block;text-align:right;font:600 22px I;color:#4FA3E0;margin-top:6px}
.x{position:absolute;right:-34px;top:-30px;width:96px;height:96px;border-radius:50%;background:#E0242B;color:#fff;font:800 60px/96px I;text-align:center;box-shadow:0 6px 18px rgba(224,36,43,.5);transform:rotate(-8deg)}
.check{list-style:none;margin-top:28px;display:grid;gap:14px}
.check li{font:700 38px/1.2 I;padding-left:62px;position:relative}
.claro .check li{color:#1a1a1a}.escuro .check li{color:#fff}
.check li::before{content:"";position:absolute;left:0;top:2px;width:42px;height:42px;border:4px solid #E0242B;border-radius:10px;background:#fff}
.check.ok li::before{content:"✓";border-color:#22c55e;background:#22c55e;color:#06200f;font:800 32px/36px I;text-align:center}
.preco{margin-top:24px;display:inline-block;font:700 32px I;color:#fff;background:rgba(0,0,0,.45);border:2px solid rgba(255,255,255,.25);padding:12px 22px;border-radius:14px}
.preco b{font:800 46px B;color:#4DFF8A;margin-left:8px}
.cta{position:absolute;left:64px;right:64px;bottom:${H > 1500 ? 150 : 70}px;background:linear-gradient(180deg,#2ee06a,#16a34a);color:#04210f;font:800 40px I;text-align:center;padding:30px 20px;border-radius:22px;box-shadow:0 10px 0 #0f6b30,0 18px 40px rgba(0,0,0,.35);text-transform:uppercase}
.marca{position:absolute;left:0;right:0;bottom:${H > 1500 ? 90 : 22}px;text-align:center;font:700 22px I;letter-spacing:.12em;text-transform:uppercase}
.claro .marca{color:#7a7a7a}.escuro .marca{color:rgba(255,255,255,.7)}
</style></head><body class="${ad.tema}"><div class="bg"></div><div class="veu"></div>
<div class="box"><div class="tag">${ad.tag}</div><h1>${ad.h}</h1>${ad.extra || ''}${ad.sub ? `<p class="sub">${ad.sub}</p>` : ''}</div>
<div class="cta">${ad.cta} →</div><div class="marca">Protocolo da Reconquista · diagnóstico grátis</div></body></html>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const ad of ADS) for (const [W, H, suf] of [[1080, 1350, 'feed'], [1080, 1920, 'stories']]) {
    await p.setViewportSize({ width: W, height: H }); await p.setContent(html(ad, W, H)); await p.waitForTimeout(250);
    await p.screenshot({ path: path.join(OUT, `${ad.id}_${suf}.png`) }); console.log('OK', ad.id, suf);
  }
  await b.close();
})();
