const C = require('../load.js');
const x = C.modules.find(m => m.id === 'x6');
const ws = [
  `<div class="box"><b class="t">O que as minhas redes mostraram até hoje</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Posts que eu vou arquivar ou não vou fazer</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Coisas reais da minha vida que eu posso mostrar</b>${C.lines(5)}</div>`,
  `<div class="box"><b class="t">O que eu faço quando der vontade de olhar o perfil dela</b>${C.lines(4)}</div>`,
];
module.exports = {
  slug: 'redes-sociais-sem-erro',
  tag: 'CONTEÚDO EXTRA', short: 'Redes Sociais sem Erro',
  title: 'Redes Sociais sem Erro',
  tagline: 'O que postar, o que nunca postar e como parar de vigiar o perfil dela durante a reconquista.',
  intro: `<p>Depois de um término, cada story vira uma mensagem, mesmo quando você não quer. Este guia mostra como usar as redes a seu favor: mostrando a sua vida, sem indiretas e sem joguinhos.</p>
<div class="tip">💡 Este conteúdo também está no seu app, na seção Conteúdo Extra.</div>`,
  chapters: x.lessons.map((l, i) => ({ title: l.title, body: l.body + (ws[i] || '') })),
  outroTitle: 'Sua vida em primeiro plano',
  outro: 'As redes mostram o que você está construindo. Cuide primeiro da sua vida real: o resto acompanha.'
};
