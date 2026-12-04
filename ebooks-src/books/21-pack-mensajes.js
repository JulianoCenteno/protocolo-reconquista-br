const C = require('../load.js');
const x = C.modules.find(m => m.id === 'x1');
const M = C.msgs('bump1');
const cats = Object.entries(M);
const half = Math.ceil(cats.length / 2);
const block = arr => arr.map(([cat, list]) => `<h3>${cat}</h3>` + list.map(t => `<div class="msg">${C.esc(t)}</div>`).join('')).join('');
module.exports = {
  slug: 'pack-de-mensagens-para-cada-situacao',
  tag: 'CONTEÚDO EXTRA', short: 'Pack de Mensagens', openers: false,
  title: 'Pack de Mensagens para Cada Situação',
  tagline: '+40 mensagens prontas para as situações mais difíceis: se ela responde seco, se está brava, se manda mensagem primeiro, datas especiais e muito mais.',
  intro: `<p>Este pack complementa o Guia de Mensagens Estratégicas com mensagens para situações específicas, aquelas em que normalmente a gente fica sem saber o que dizer ou diz a pior coisa possível.</p>
<div class="tip">💡 Todas estas mensagens também estão na aba Mensagens do seu app, marcadas com ⭐, com botão de copiar.</div>
<p>Antes de usar, leia o primeiro capítulo: mensagem copiada ao pé da letra dá para perceber. Mensagem adaptada soa como você.</p>`,
  chapters: [
    ...x.lessons.map(l => ({ title: l.title, body: l.body })),
    { title: 'Mensagens, parte 1', body: block(cats.slice(0, half)) },
    { title: 'Mensagens, parte 2', body: block(cats.slice(half)) },
    { title: 'Minhas mensagens personalizadas', body: `<p>Escreva aqui as suas versões das mensagens que você mais vai usar, com as suas palavras.</p>${[1,2,3].map(i => `<div class="box"><b class="t">Situação:</b>${C.lines(3)}</div>`).join('')}` },
  ],
  outroTitle: 'Você sempre vai saber o que dizer',
  outro: 'E quando não souber, lembre: às vezes a melhor mensagem é a que você não envia.'
};
