const { lines: L } = require('../load.js');
module.exports = {
  slug: 'presente-surpresa-kit-de-emergencia-emocional',
  tag: 'PRESENTE SURPRESA', short: 'Presente Surpresa', openers: false,
  title: 'Kit de Emergência Emocional',
  tagline: 'Ferramentas para os momentos em que a ansiedade vence: de madrugada, depois de ver uma foto, quando alguém fala o nome dela.',
  intro: `
<p>Tem momentos em que a cabeça não para. São 2 da manhã, você viu uma foto, alguém falou dela, e você sente que precisa mandar mensagem <b>agora</b>.</p>
<p>Este kit existe para esses momentos. Você não vai encontrar teoria: vai encontrar ferramentas que se usam em minutos.</p>
<div class="tip">💡 Tudo deste kit também está dentro do seu app, no botão vermelho 🆘 lá em cima. Deixe sempre à mão.</div>`,
  chapters: [
    { title: 'A regra de ouro: 30 minutos', body: `
<p><b>Nunca mande mensagem nos primeiros 30 minutos</b> depois de sentir um impulso forte.</p>
<p>Os impulsos emocionais sobem como uma onda e depois descem. Se você age no pico, se arrepende. Se espera, em 30 minutos a intensidade costuma cair pela metade, e você consegue decidir com a cabeça fria.</p>
<h3>O que fazer nesses 30 minutos</h3>
<ol>
<li>Abra o botão 🆘 do seu app.</li>
<li>Faça a respiração 4-6 (capítulo 2).</li>
<li>Escreva no Diário o que você diria para ela.</li>
<li>Faça algo com o corpo: caminhe, tome um banho, faça flexões.</li>
<li>Se depois de 30 minutos você ainda quiser mandar mensagem, confira o texto com o checklist do capítulo 5.</li>
</ol>` },
    { title: 'Respiração 4-6', body: `
<p>É a ferramenta mais rápida para baixar a ansiedade. Expirar por mais tempo do que você inspira avisa o seu corpo de que ele está seguro.</p>
<div class="box"><b class="t">Como fazer</b><ol><li>Sente ou deite. Solte os ombros.</li><li>Inspire pelo nariz contando 4 segundos.</li><li>Expire devagar pela boca contando 6 segundos.</li><li>Repita 6 vezes (um minuto).</li></ol></div>
<p>No seu app, dentro do botão 🆘, tem um círculo animado que guia o ritmo.</p>
<h3>Outras técnicas rápidas</h3>
<ul>
<li><b>5-4-3-2-1:</b> diga 5 coisas que você vê, 4 que você toca, 3 que você ouve, 2 que você cheira e 1 que você sente o gosto. Isso te traz para o presente.</li>
<li><b>Água no rosto:</b> lavar o rosto com água fria ajuda a cortar a espiral.</li>
<li><b>Movimento:</b> 20 agachamentos ou uma caminhada rápida queimam a adrenalina.</li>
</ul>` },
    { title: 'Escreva aqui, não para ela', body: `
<p>O que você sente precisa sair. O problema não é sentir: é mandar para ela. Escrever sem enviar te dá o alívio sem o custo.</p>
<div class="box"><b class="t">O que eu diria para ela agora mesmo é…</b>${L(7)}</div>
<div class="box"><b class="t">O que eu realmente preciso neste momento é…</b>(companhia, dormir, comer, falar com alguém, me distrair)${L(2)}</div>
<p>No app, tudo o que você escreve no botão 🆘 fica salvo no seu Diário. Ler uma semana depois vai te mostrar o quanto você avançou.</p>` },
    { title: 'Seus momentos de risco', body: `
<p>Os impulsos não aparecem do nada. Quase sempre têm gatilhos. Conhecer esses gatilhos te permite se antecipar.</p>
<ul class="check">
<li>À noite, antes de dormir</li>
<li>Depois de beber</li>
<li>Fins de semana sem programa</li>
<li>Depois de olhar as redes dela</li>
<li>Datas especiais (aniversário de namoro, aniversário dela)</li>
<li>Quando alguém fala dela</li>
<li>Ao ouvir certas músicas</li>
</ul>
<div class="box"><b class="t">Meu plano para os meus 3 momentos de maior risco</b>${L(5)}</div>` },
    { title: 'Checklist antes de enviar', body: `
<p>Se já se passaram 30 minutos e você ainda quer mandar mensagem, confira:</p>
<ul class="check">
<li>Já se passaram 30 minutos desde que senti o impulso?</li>
<li>Um homem tranquilo e seguro mandaria isso?</li>
<li>Tem alguma das 6 Palavras Proibidas?</li>
<li>Estou no momento certo da Rota para mandar mensagem?</li>
<li>Respeita o que ela me pediu (espaço, bloqueio, distância)?</li>
<li>Estou sóbrio e descansado?</li>
</ul>
<p>Se ficou em dúvida em alguma, a resposta é <b>esperar</b>. Amanhã você vai ver de outro jeito.</p>
<div class="quote">"Cada impulso que você não segue te deixa mais forte que o anterior."</div>` },
    { title: 'Quando pedir ajuda', body: `
<p>Um término dói, e está tudo bem doer. Mas às vezes a tristeza fica pesada demais.</p>
<p>Converse com alguém de confiança ou com um profissional de saúde mental se:</p>
<ul>
<li>Você está há semanas sem conseguir dormir, comer ou trabalhar normalmente.</li>
<li>Sente que não faz sentido seguir em frente.</li>
<li>Está usando álcool ou outras substâncias para aguentar.</li>
</ul>
<div class="tip">💛 Se em algum momento você tiver pensamentos de se machucar, procure ajuda imediatamente: ligue para o CVV no 188 (gratuito, 24 horas) ou para o SAMU no 192, ou fale agora mesmo com alguém próximo. Você não está sozinho, e pedir ajuda é um ato de coragem.</div>` },
  ],
  outroTitle: 'Você é mais forte que o impulso',
  outro: 'Guarde este kit por perto. E lembre que, no seu app, o botão 🆘 está sempre a um toque.'
};
