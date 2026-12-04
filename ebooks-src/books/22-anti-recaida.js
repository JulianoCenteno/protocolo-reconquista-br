const C = require('../load.js');
const x = C.modules.find(m => m.id === 'x2');
const ws = [
  `<div class="box"><b class="t">O que vamos fazer diferente desta vez</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Nossos combinados</b>${C.lines(6)}</div>`,
  `<div class="box"><b class="t">Nosso sinal para pausar uma discussão</b>${C.lines(2)}</div>`,
  `<div class="box"><b class="t">Meus sinais de alerta pessoais</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Nossos rituais</b>${C.lines(4)}</div>`,
];
module.exports = {
  slug: 'plano-anti-recaida',
  tag: 'CONTEÚDO EXTRA', short: 'Plano Anti-Recaída',
  title: 'Plano Anti-Recaída',
  tagline: 'Como construir um relacionamento novo e mais forte quando ela voltar, para não repetir o término.',
  intro: `<p>Voltar é só metade do caminho. Muitos casais reatam e, poucos meses depois, terminam de novo exatamente pelos mesmos motivos. Este plano existe para que isso não aconteça com vocês.</p>
<p>Cada capítulo tem uma folha de exercício. O ideal é preencher <b>juntos</b>, num momento tranquilo.</p>
<div class="tip">💡 Este conteúdo também está no seu app, na seção Conteúdo Extra.</div>`,
  chapters: x.lessons.map((l, i) => ({ title: l.title, body: l.body + (ws[i] || '') })),
  outroTitle: 'Desta vez, diferente',
  outro: 'Um relacionamento que sobreviveu a um término e aprendeu com ele pode ficar mais forte do que antes. Cuidem dele todos os dias.'
};
