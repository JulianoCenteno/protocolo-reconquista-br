const C = require('../load.js');
const x = C.modules.find(m => m.id === 'x4');
const ws = [
  `<div class="box"><b class="t">O que eu acho que ela mais gosta (e vou confirmar perguntando)</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Meus 4 gestos desta semana</b>${C.lines(4)}</div>`,
  '',
  `<div class="box"><b class="t">Perguntas que vou fazer a ela num momento tranquilo</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Quando eu costumo acelerar? (situações, pensamentos)</b>${C.lines(4)}</div>`,
  `<table class="t"><tr><th>Semana</th><th>Kegel (dias)</th><th>Treinos</th><th>Pausas por treino</th></tr>${[1, 2, 3].map(s => `<tr><td>${s}</td><td></td><td></td><td></td></tr>`).join('')}</table>`,
  '',
];
module.exports = {
  slug: 'quimica-a-dois',
  tag: 'CONTEÚDO EXTRA', short: 'Química a Dois',
  title: 'Química a Dois',
  subtitle: 'Satisfação e controle na hora H',
  tagline: 'Como deixar ela realmente satisfeita e como durar mais na cama, com técnicas simples, respeitosas e treináveis.',
  intro: `<p>Este guia é sobre duas coisas que quase todo homem quer melhorar e quase ninguém aprende direito: deixar a parceira satisfeita de verdade e ter mais controle para durar mais.</p>
<p>Nada aqui é truque. São princípios de conexão, comunicação e treino do corpo que funcionam com tempo e prática.</p>
<div class="tip">💡 Este conteúdo também está no seu app. Leia, treine e volte a ele quantas vezes quiser.</div>`,
  chapters: x.lessons.map((l, i) => ({ title: l.title, body: l.body + (ws[i] || '') })),
  outroTitle: 'Química se constrói',
  outro: 'Atenção, generosidade e um pouco de treino mudam muito a vida a dois. Vá no seu ritmo e aprenda com ela.'
};
