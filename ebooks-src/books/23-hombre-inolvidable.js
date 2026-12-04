const C = require('../load.js');
const x = C.modules.find(m => m.id === 'x3');
const weeks = [['Semana 1 · Disciplina', 0, 7], ['Semana 2 · Mente', 7, 14], ['Semana 3 · Imagem e vida social', 14, 21], ['Semana 4 · Propósito', 21, 30]];
module.exports = {
  slug: 'homem-inesquecivel-desafio-de-30-dias',
  tag: 'DESAFIO 30 DIAS', short: 'Homem Inesquecível',
  title: 'Homem Inesquecível',
  subtitle: 'Desafio de 30 Dias',
  tagline: 'Um desafio por dia para transformar sua confiança, seu corpo, sua mente e sua vida social. Funciona se ela voltar ou não.',
  intro: `<p>Nos próximos 30 dias você vai cumprir um desafio diário. Alguns são fáceis, outros vão te tirar da zona de conforto. Todos somam.</p>
<p>Marque cada dia aqui ou na aba 👑 Desafio do seu app e, no fim de cada semana, preencha a reflexão.</p>
<div class="tip">💡 Regra do desafio: se falhar um dia, você não recomeça do zero. Simplesmente segue no dia seguinte. Constância vale mais que perfeição.</div>`,
  chapters: [
    ...x.lessons.map(l => ({ title: l.title, body: l.body })),
    ...weeks.map(([t, a, b]) => ({ title: t, body: `<ul class="check">${C.challenges.slice(a, b).map((c, i) => `<li><b style="color:#b45309">Dia ${a + i + 1}.</b> ${C.esc(c)}</li>`).join('')}</ul><div class="box"><b class="t">Reflexão da semana</b>O que foi mais difícil? O que mudou em você?${C.lines(4)}</div>` })),
    { title: 'Meu antes e depois', body: `<table class="t"><tr><th>Área</th><th>Dia 1</th><th>Dia 30</th></tr>${['Confiança (1–10)', 'Energia (1–10)', 'Sono (horas)', 'Treinos por semana', 'Horas nas redes por dia', 'Programas sociais por semana'].map(a => `<tr><td>${a}</td><td></td><td></td></tr>`).join('')}</table><div class="box"><b class="t">Carta ao homem que eu era há 30 dias</b>${C.lines(6)}</div>` },
  ],
  outroTitle: 'Inesquecível, por você',
  outro: 'O que você construiu em 30 dias é seu para sempre. Repita o desafio quando quiser subir mais um nível.'
};
