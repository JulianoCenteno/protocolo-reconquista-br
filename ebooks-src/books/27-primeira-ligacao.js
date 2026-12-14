const C = require('../load.js');
const x = C.modules.find(m => m.id === 'x7');
const ws = [
  `<div class="box"><b class="t">Sinais que ela já me deu</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Meus 3 assuntos</b>${C.lines(6)}</div>`,
  `<div class="box"><b class="t">Perguntas abertas que eu posso fazer</b>${C.lines(5)}</div>`,
  null,
  `<div class="box"><b class="t">Como foi a ligação e o que eu aprendi</b>${C.lines(5)}</div>`,
];
module.exports = {
  slug: 'a-primeira-ligacao',
  tag: 'CONTEÚDO EXTRA', short: 'A Primeira Ligação',
  title: 'A Primeira Ligação',
  tagline: 'Como conduzir a primeira ligação ou chamada de vídeo quando ela aceitar conversar.',
  intro: `<p>Ouvir a voz um do outro muda tudo. Uma boa primeira ligação reaproxima mais do que dezenas de mensagens. Uma ligação ruim, cedo demais ou cheia de cobrança, pode fazer vocês voltarem várias casas.</p>
<p>Este guia mostra o momento certo, o que preparar, o que falar e como encerrar.</p>
<div class="tip">💡 Este conteúdo também está no seu app, na seção Conteúdo Extra.</div>`,
  chapters: x.lessons.map((l, i) => ({ title: l.title, body: l.body + (ws[i] || '') })),
  outroTitle: 'Uma conversa de cada vez',
  outro: 'Não existe ligação perfeita. Existe ligação leve, curta e sincera. Faça a sua parte e deixe a conversa respirar.'
};
