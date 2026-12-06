const C = require('../load.js');
const x = C.modules.find(m => m.id === 'x5');
const ws = [
  `<div class="box"><b class="t">Sinais verdes que eu vejo hoje</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Meu convite (rascunho)</b>${C.lines(3)}</div>`,
  `<div class="box"><b class="t">Lugar · dia · horário · roupa</b>${C.lines(3)}</div>`,
  '',
  `<div class="box"><b class="t">Meus assuntos para cada bloco</b>Leve:${C.lines(2)}Vida hoje:${C.lines(2)}Lembrança boa:${C.lines(2)}</div>`,
  `<div class="box"><b class="t">O que eu reconheço e o que mudou em mim (com fatos)</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Como foi o encontro? O que repetir e o que evitar</b>${C.lines(4)}</div>`,
  '',
];
module.exports = {
  slug: 'roteiro-do-reencontro',
  tag: 'CONTEÚDO EXTRA', short: 'Roteiro do Reencontro',
  title: 'Roteiro do Reencontro',
  subtitle: 'O primeiro encontro, passo a passo',
  tagline: 'Quando propor, onde ir, o que falar, o que evitar e o que fazer depois do primeiro encontro.',
  intro: `<p>Vocês voltaram a conversar. Agora vem o momento que mais deixa um homem nervoso: o primeiro encontro.</p>
<p>Este roteiro te leva do convite até a conversa sobre voltar, com modelos de mensagem, assuntos e folhas para planejar cada passo.</p>
<div class="tip">💡 Este conteúdo também está no seu app, na seção Conteúdo Extra.</div>`,
  chapters: x.lessons.map((l, i) => ({ title: l.title, body: l.body + (ws[i] || '') })),
  outroTitle: 'Um encontro de cada vez',
  outro: 'Sem pressa e sem pressão. A confiança se reconstrói em vários encontros bons, e quem decide o próximo passo são vocês dois.'
};
