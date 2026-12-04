const { lines: L } = require('../load.js');
module.exports = {
  slug: 'bonus-3-como-ler-os-sinais-de-interesse',
  tag: 'BÔNUS 3', short: 'Bônus 3', openers: false,
  title: 'Como Ler os Sinais de Interesse',
  tagline: 'Aprenda a diferenciar quando avançar, quando manter o ritmo e quando dar espaço, sem adivinhar e sem pressionar.',
  intro: `
<p>Um dos erros mais comuns depois de um término é ver sinais onde eles não existem, ou ignorar os que estão ali. Um "kkk" vira esperança, um dia sem resposta vira tragédia.</p>
<p>Este guia te dá um mapa simples: <b>verde, amarelo e vermelho</b>. Não para "decifrá-la" nem manipulá-la, e sim para respeitar o ritmo dela e não estragar uma boa oportunidade por ansiedade.</p>
<div class="tip">⚠️ Nenhum sinal isolado significa nada. O que importa é o <b>padrão</b> ao longo de várias semanas.</div>`,
  chapters: [
    { title: 'O semáforo dos sinais', body: `
<h3>🟢 Verde: pode avançar devagar</h3>
<ul>
<li>Ela puxa conversa por conta própria.</li>
<li>Responde com perguntas e prolonga o papo.</li>
<li>Usa o humor ou os apelidos que vocês tinham.</li>
<li>Menciona lembranças de vocês, sem você puxar o assunto.</li>
<li>Te conta coisas pessoais ou pede a sua opinião.</li>
<li>Aceita ou propõe um encontro.</li>
</ul>
<h3>🟡 Amarelo: mantenha o ritmo, sem pressionar</h3>
<ul>
<li>Responde com gentileza, mas curto.</li>
<li>Demora muito para responder, mas responde.</li>
<li>Conversa com você, mas evita assuntos pessoais.</li>
<li>Reage aos seus stories, mas não puxa conversa.</li>
</ul>
<h3>🔴 Vermelho: dê espaço</h3>
<ul>
<li>Não responde, ou responde sempre com monossílabos.</li>
<li>Pede explicitamente para você não escrever.</li>
<li>Te bloqueia.</li>
<li>Diz que está com outra pessoa e não quer confusão.</li>
</ul>` },
    { title: 'O que fazer em cada cor', body: `
<table class="t"><tr><th>Cor</th><th>O que fazer</th><th>O que NÃO fazer</th></tr>
<tr><td>🟢 Verde</td><td>Mantenha conversas gostosas. Depois de várias interações boas, proponha um programa leve (um café, um passeio).</td><td>Se declarar, falar em "voltar" ou acelerar tudo de uma vez.</td></tr>
<tr><td>🟡 Amarelo</td><td>Siga com a sua vida. Mensagens espaçadas, leves, sem perguntas pesadas.</td><td>Perguntar "por que você tá assim?" ou aumentar a frequência para compensar.</td></tr>
<tr><td>🔴 Vermelho</td><td>Recue com respeito. Silêncio. Trabalhe em você.</td><td>Procurar "a técnica para reverter" ou insistir por outros canais.</td></tr></table>
<div class="quote">"Se algo tiver que acontecer, vai acontecer pela liberdade, não pela pressão."</div>
<p>Avançar no verde não significa correr. Significa dar <b>mais um passo</b> e voltar a observar.</p>` },
    { title: 'Sinais nas redes sociais', body: `
<p>As redes confundem muito. Antes de interpretar qualquer coisa, lembre: o que ela posta é sobre a vida dela, não necessariamente sobre você.</p>
<h3>O que pode significar algo (se tiver padrão)</h3>
<ul>
<li>Ela vê os seus stories com frequência e rápido.</li>
<li>Reage ou responde às suas publicações.</li>
<li>Volta a te seguir depois de ter deixado de seguir.</li>
</ul>
<h3>O que quase nunca significa nada</h3>
<ul>
<li>Uma música triste nos stories.</li>
<li>Uma frase "indireta".</li>
<li>Uma foto com outra pessoa (ou sozinha).</li>
</ul>
<div class="ex">✍️ <b>Regra prática:</b> não olhe o perfil dela mais de uma vez por dia. Melhor ainda: não olhe. Cada olhada alimenta a ansiedade e te faz enxergar sinais falsos.</div>` },
    { title: 'As armadilhas da interpretação', body: `
<p>Quando você quer muito que algo aconteça, a mente te engana. Estas são as armadilhas mais comuns:</p>
<div class="box"><b class="t">1. A esperança inflada</b>Ela respondeu com gentileza e você já imagina a reconciliação. Calma: uma boa conversa é só isso.</div>
<div class="box"><b class="t">2. A catástrofe</b>Ela demorou um dia para responder e você acha que acabou tudo. Ela tem trabalho, amigos e uma vida.</div>
<div class="box"><b class="t">3. Ler como antes</b>O que significava algo quando vocês estavam juntos já não significa a mesma coisa. Ela também está mudando.</div>
<div class="box"><b class="t">4. Buscar confirmação com terceiros</b>Perguntar para as amigas dela o que ela falou de você traz fofoca e pressão. Evite.</div>
<p>A solução para todas: <b>observe o padrão de semanas, não a mensagem de hoje</b>.</p>` },
    { title: 'Seu registro de sinais', body: `
<p>Durante duas semanas, anote cada interação. No final, olhe o padrão com a cabeça fria.</p>
<table class="t"><tr><th style="width:18%">Data</th><th>O que aconteceu</th><th style="width:16%">Cor</th></tr>
${'<tr><td>&nbsp;</td><td></td><td></td></tr>'.repeat(10)}</table>
<div class="box"><b class="t">Minha conclusão depois de 2 semanas</b>${L(3)}</div>` },
  ],
  outroTitle: 'Observe, respeite, avance',
  outro: 'Ler bem os sinais é respeitar o ritmo dela. Quando estiver em dúvida, volte para a Rota de 15 Dias no seu app: lá você sabe exatamente o que fazer em cada dia.'
};
