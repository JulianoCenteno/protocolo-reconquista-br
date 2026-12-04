const C = require('../load.js');
const L = C.lines;
const core = C.modules.filter(m => m.product === 'core' && !m.bonus);
const lessonHtml = m => m.lessons.map((l, i) => `<h3 style="font-family:Cinzel;color:#b45309;font-size:10.5pt;margin-top:${i ? 7 : 1}mm">Lição ${i + 1} · ${l.title}</h3>${l.body}`).join('');
const worksheet = {
  m1: `<div class="box"><b class="t">Meu diagnóstico</b>Por que vocês terminaram, na visão dela? E na sua? Qual parte foi sua?${L(5)}</div>`,
  m2: `<div class="box"><b class="t">Meu rascunho da Mensagem Restauradora</b>${L(4)}</div>`,
  m3: `<div class="box"><b class="t">Minha Desculpa Invisível</b>Que mudança concreta eu vou mostrar com atitudes (e não com palavras)?${L(3)}</div>`,
  m5: `<div class="box"><b class="t">Meus exercícios desta semana</b>${L(3)}</div>`,
  m6: `<div class="box"><b class="t">Meu plano de vida própria</b>Uma meta física · uma social · uma pessoal:${L(3)}</div>`,
  m9: `<div class="box"><b class="t">Meu plano para o encontro</b>Lugar, horário e duração ideal:${L(3)}</div>`,
};
const route = C.route.map(d => `<div class="box"><b class="t">Dia ${d.day} · ${d.title}</b><ul class="check" style="margin-top:1mm">${d.tasks.map(t => `<li>${C.esc(t)}</li>`).join('')}</ul></div>`).join('');
module.exports = {
  slug: 'protocolo-da-reconquista',
  tag: 'MANUAL OFICIAL', short: 'Manual',
  title: 'Protocolo da Reconquista',
  subtitle: 'O método passo a passo',
  tagline: 'O plano completo para recuperar a sua calma, reconstruir a conexão e dar uma nova chance ao relacionamento, sem desespero e sem pressão.',
  intro: `
<p>Seja bem-vindo. Se este manual está nas suas mãos, é porque algo se quebrou e você quer consertar. Antes de começar, uma promessa honesta: este protocolo não faz mágica nem controla a vontade de ninguém. O que ele faz é mais poderoso: te transforma na melhor versão de você e mostra como se comunicar para que ela <b>queira</b> se aproximar de novo.</p>
<h3>Como ele está organizado</h3>
<ul>
<li><b>Capítulos 1 a 10:</b> o método, na ordem em que você vai aplicar.</li>
<li><b>Capítulo 11:</b> a Rota de 15 Dias, seu plano diário com tarefas concretas.</li>
<li><b>Folhas de exercício:</b> espaços para escrever. Use. Escrever organiza a cabeça.</li>
</ul>
<div class="tip">💡 Todo este conteúdo também está no seu app, com o seu progresso, as tarefas marcadas, as mensagens prontas para copiar e o botão 🆘 para os momentos difíceis.</div>
<p><b>As 3 regras do protocolo:</b> primeiro você, depois ela · um passo por dia · ela decide, e respeitar isso faz parte do que te torna atraente.</p>`,
  chapters: [
    ...core.map(m => ({ title: m.title.replace(/^.*?:\s(?=Seu Diag)/, ''), lead: m.desc, body: lessonHtml(m) + (worksheet[m.id] || '') })),
    { title: 'A Rota de 15 Dias', lead: 'Seu plano diário. Marque cada tarefa quando concluir.', body: `<p>Siga os dias em ordem. Não pule etapas, mesmo morrendo de vontade de mandar mensagem: a ordem importa. Você pode marcar as tarefas aqui ou na aba Rota 15 do seu app.</p>${route}` },
  ],
  outroTitle: 'Um passo por dia',
  outro: 'Agora você tem o mapa completo. O que falta é percorrer, dia após dia. Abra o seu app, marque a primeira tarefa e comece hoje.'
};
