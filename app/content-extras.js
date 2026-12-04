/* =========================================================
   PRODUTOS EXTRAS
   bump1  = Pack de Mensagens para Cada Situação (order bump)
   bump2  = Plano Anti-Recaída (order bump)
   upsell = Homem Inesquecível: Desafio de 30 Dias (upsell / downsell)
   ========================================================= */

/* ---------- ORDER BUMP 1: PACK DE MENSAGENS ---------- */
CONTENT.modules.push({
  id: "x1", product: "bump1", icon: "📲", title: "Pack de Mensagens para Cada Situação",
  desc: "+40 mensagens extras para as situações mais difíceis. Estão na aba Mensagens.",
  lessons: [
  { id: "x1l1", title: "Como adaptar qualquer mensagem", min: 4, body: `
<p>Os modelos são um ponto de partida. Para funcionarem, eles precisam soar como você.</p>
<ol>
<li><b>Troque as palavras</b> pelo seu jeito de falar (se você nunca diz "top", não vai dizer agora).</li>
<li><b>Coloque um detalhe real</b> de vocês: um lugar, um nome, uma piada interna.</li>
<li><b>Encurte</b> se der. Quase sempre, menos é mais.</li>
<li><b>Confira as 6 Palavras Proibidas</b> antes de enviar.</li>
</ol>
<div class="tip">💡 As mensagens do Pack aparecem marcadas com ⭐ na aba <b>Mensagens</b>.</div>
` }
  ]
});
CONTENT.messages.push(
 { cat: "Datas especiais", product: "bump1", text: "Feliz Natal 🎄 Espero que você aproveite muito com a sua família." },
 { cat: "Datas especiais", product: "bump1", text: "Feliz Ano Novo 🎉 Que esse ano te traga tudo o que você tá buscando." },
 { cat: "Datas especiais", product: "bump1", text: "Hoje é aniversário da sua mãe, né? Manda um abraço meu pra ela, se você achar ok." },
 { cat: "Datas especiais", product: "bump1", text: "Boa sorte amanhã na [prova/entrevista/evento]. Tenho certeza que vai mandar bem." },
 { cat: "Datas especiais", product: "bump1", text: "Parabéns por [conquista]. Sempre soube que você ia conseguir." },
 { cat: "Se ela escrever primeiro", product: "bump1", text: "Oi! Que surpresa boa 😊 Como você tá?" },
 { cat: "Se ela escrever primeiro", product: "bump1", text: "Kkkk eu tava pensando nisso outro dia. E aí, como tá tudo por aí?" },
 { cat: "Se ela escrever primeiro", product: "bump1", text: "Fico muito feliz de ter notícias suas. Me conta, o que você tem feito?" },
 { cat: "Se ela escrever primeiro", product: "bump1", text: "Que bom falar com você! Eu tô bem, com bastante coisa nova. E você?" },
 { cat: "Se ela responder seco", product: "bump1", text: "Que bom que você tá bem. Boa semana pra você!" },
 { cat: "Se ela responder seco", product: "bump1", text: "Beleza 😊 Se cuida." },
 { cat: "Se ela responder seco", product: "bump1", text: "Entendi, não vou tomar mais seu tempo. Abraço!" },
 { cat: "Se ela estiver brava", product: "bump1", text: "Entendo que você esteja chateada, e você tem razão de se sentir assim. Não quero discutir, só quero que saiba que tô ouvindo." },
 { cat: "Se ela estiver brava", product: "bump1", text: "Não vou te pedir pra não ficar brava. Você tem motivo. Te dou o espaço que você precisar." },
 { cat: "Se ela estiver brava", product: "bump1", text: "Obrigado por me falar com essa clareza. Me ajuda a entender. Desculpa, de verdade." },
 { cat: "Se ela perguntar como você está", product: "bump1", text: "Bem, sinceramente. Tô focado em [atividade/projeto] e tá me fazendo muito bem. E você?" },
 { cat: "Se ela perguntar como você está", product: "bump1", text: "Melhor do que eu esperava 😊 Aprendi bastante nessas semanas. E você, como tá?" },
 { cat: "Se ela perguntar como você está", product: "bump1", text: "Uns dias melhores que outros, mas bem. Voltei a [hobby] e tô curtindo muito." },
 { cat: "Se ela falar de outra pessoa", product: "bump1", text: "Que bom que você tá bem. De verdade, te desejo tudo de melhor." },
 { cat: "Se ela falar de outra pessoa", product: "bump1", text: "Obrigado por me contar. Eu respeito. Se cuida." },
 { cat: "Humor e cumplicidade", product: "bump1", text: "Acabei de ver um meme que é exatamente você na segunda-feira 😂 [meme]" },
 { cat: "Humor e cumplicidade", product: "bump1", text: "Continuo sem saber dobrar o lençol do jeito que você me ensinou kkkk" },
 { cat: "Humor e cumplicidade", product: "bump1", text: "Pergunta séria: qual era o nome daquele restaurante horrível que a gente foi aquela vez? 😂" },
 { cat: "Humor e cumplicidade", product: "bump1", text: "Hoje alguém falou [frase típica dela] e eu quase morri de rir." },
 { cat: "Reencontro", product: "bump1", text: "Abriu um lugar novo de [comida que ela gosta] perto da sua casa. Lembrei de você. Bora experimentar um dia?" },
 { cat: "Reencontro", product: "bump1", text: "Esse sábado vou no [evento/parque]. Se quiser dar uma passada, me avisa 😊" },
 { cat: "Reencontro", product: "bump1", text: "Curti muito aquele dia. Obrigado pelo papo." },
 { cat: "Reencontro", product: "bump1", text: "Que tal a gente repetir aquele programa semana que vem?" },
 { cat: "Falar da relação", product: "bump1", text: "Se um dia você quiser conversar sobre o que aconteceu, tô disposto a te ouvir. Sem pressão, quando você quiser." },
 { cat: "Falar da relação", product: "bump1", text: "Fiquei pensando no que você me disse. Você tinha razão em várias coisas e eu queria te falar isso." },
 { cat: "Falar da relação", product: "bump1", text: "Não quero que a gente volte pro que era antes. Se um dia rolar alguma coisa, queria que fosse algo novo e melhor." },
 { cat: "Falar da relação", product: "bump1", text: "Tô gostando muito de como a gente tá conversando agora. Sem pressão, só queria te dizer isso." },
 { cat: "Assuntos práticos", product: "bump1", text: "Oi, tô te escrevendo só por causa de [assunto prático]. Fica bom pra você [dia/horário]?" },
 { cat: "Assuntos práticos", product: "bump1", text: "Perfeito, combinado então. Valeu!" },
 { cat: "Assuntos práticos", product: "bump1", text: "Deixei [objeto] com [pessoa/lugar]. Me avisa se chegou certinho." },
 { cat: "Encerrar com dignidade", product: "bump1", text: "Obrigado por tudo que a gente viveu. Levo o que foi bom. Te desejo uma vida muito feliz." },
 { cat: "Encerrar com dignidade", product: "bump1", text: "Entendo sua decisão. Não vou mais te escrever, pra você ter o seu espaço. Se cuida." },
 { cat: "Encerrar com dignidade", product: "bump1", text: "Foi importante pra mim. Tomara que dê tudo muito certo pra você." },
 { cat: "Suas boas notícias", product: "bump1", text: "Não sei se você vai achar interessante, mas no fim [conquista sua]. Lembrei que você sempre me incentivava nisso." },
 { cat: "Suas boas notícias", product: "bump1", text: "Vou te contar uma: comecei [atividade nova]. Acho que você ia rir se me visse kkkk" }
);

/* ---------- ORDER BUMP 2: PLANO ANTI-RECAÍDA ---------- */
CONTENT.modules.push({
  id: "x2", product: "bump2", icon: "🛡️", title: "Plano Anti-Recaída",
  desc: "Como construir um relacionamento novo e mais forte quando ela voltar, para não repetir o término.",
  lessons: [
  { id: "x2l1", title: "Voltar não é o fim: é o começo", min: 5, body: `
<p>Muitos casais voltam e, em 3 meses, se separam de novo. Por quê? Porque voltam para o mesmo relacionamento de antes, com os mesmos problemas.</p>
<p>O objetivo deste plano é que vocês não voltem para "o que era antes", e sim construam <b>algo novo</b>.</p>
<h3>As 3 primeiras semanas</h3>
<ul>
<li>Vão com calma. Não precisa decidir tudo de uma vez (mudança, planos grandes).</li>
<li>Conversem sobre o que deu errado, com calma, num momento tranquilo, não no meio de uma briga.</li>
<li>Combinem 2 ou 3 coisas concretas que cada um vai fazer diferente.</li>
</ul>
` },
  { id: "x2l2", title: "A conversa dos combinados", min: 6, body: `
<p>Escolham um momento tranquilo, sem álcool e sem pressa. Cada um responde:</p>
<ol>
<li>O que mais te machucou no relacionamento anterior?</li>
<li>Do que você precisa para se sentir bem nessa nova fase?</li>
<li>O que você está disposto a fazer diferente?</li>
</ol>
<p>Ouçam sem interromper e sem se defender. No final, anotem 3 combinados concretos (não "vamos nos comunicar melhor", e sim "quando algo incomodar, a gente conversa no mesmo dia").</p>
<div class="ex"><b>Exercício:</b> guardem os combinados e revisem juntos uma vez por mês.</div>
` },
  { id: "x2l3", title: "Como discutir sem destruir", min: 6, body: `
<ul>
<li><b>Fale de você, não dela:</b> "Eu me senti ignorado" em vez de "Você sempre me ignora".</li>
<li><b>Um assunto por discussão:</b> não traga o passado de volta.</li>
<li><b>Pausa de 20 minutos:</b> se a discussão esquentar, parem e retomem quando estiverem calmos.</li>
<li><b>Busquem solução, não culpado:</b> "O que a gente pode fazer para isso não acontecer de novo?"</li>
<li><b>Reparem rápido:</b> um abraço, uma piada, um "desculpa, exagerei" valem ouro.</li>
</ul>
` },
  { id: "x2l4", title: "Sinais de alerta de uma recaída", min: 5, body: `
<p>Fique atento se estes sinais começarem a aparecer:</p>
<ul class="no">
<li>As mesmas brigas de antes voltaram.</li>
<li>Vocês pararam de fazer planos juntos.</li>
<li>Um dos dois sente que dá mais do que o outro.</li>
<li>Tem mais crítica do que gesto de carinho.</li>
</ul>
<p>Se perceber esses sinais: conversem na hora, usando a conversa dos combinados. E se não conseguirem sair dessa sozinhos, uma terapia de casal pode ajudar muito. Não é fracasso, é investimento.</p>
` },
  { id: "x2l5", title: "Rituais que mantêm o relacionamento vivo", min: 5, body: `
<ul>
<li><b>Encontro semanal:</b> uma noite por semana só de vocês, sem celular.</li>
<li><b>Pergunta diária:</b> "Qual foi a melhor e a pior parte do seu dia?"</li>
<li><b>Gratidão:</b> agradeça por algo concreto todos os dias.</li>
<li><b>Novidade mensal:</b> uma experiência nova juntos a cada mês.</li>
<li><b>Espaço próprio:</b> cada um mantém seus amigos e hobbies. A vida própria continua sendo importante.</li>
</ul>
` }
  ]
});

/* ---------- UPSELL: HOMEM INESQUECÍVEL 30 DIAS ---------- */
CONTENT.modules.push({
  id: "x3", product: "upsell", icon: "👑", title: "Homem Inesquecível: Desafio de 30 Dias",
  desc: "Um desafio diário para transformar sua confiança, seu corpo, sua mente e sua vida social.",
  lessons: [
  { id: "x3l1", title: "Como funciona o desafio", min: 4, body: `
<p>Durante 30 dias você vai receber um desafio diário na aba <b>Desafio</b>. Cada desafio leva de 10 a 40 minutos.</p>
<h3>As 4 semanas</h3>
<ol>
<li><b>Semana 1 — Fundamentos:</b> hábitos, sono, corpo.</li>
<li><b>Semana 2 — Confiança:</b> sair da zona de conforto.</li>
<li><b>Semana 3 — Vida social:</b> conexão com outras pessoas.</li>
<li><b>Semana 4 — Propósito:</b> objetivos e visão de futuro.</li>
</ol>
<div class="tip">💡 Se falhar um dia, tudo bem: retome no dia seguinte. O importante é não falhar dois dias seguidos.</div>
` },
  { id: "x3l2", title: "Confiança se treina", min: 6, body: `
<p>Confiança não é algo com que você nasce: é o resultado de cumprir o que você promete a si mesmo. Toda vez que você diz "vou fazer X" e faz, seu cérebro registra que você é alguém confiável. Toda vez que não faz, ela enfraquece.</p>
<p>Por isso o desafio começa com coisas pequenas. Não porque sejam fáceis, mas porque cumpri-las constrói a base para as coisas grandes.</p>
` },
  { id: "x3l3", title: "Sua visão para daqui a 1 ano", min: 6, body: `
<p>Imagine que se passou um ano e deu tudo certo. Responda no Diário:</p>
<ul>
<li>Como estão seu corpo e sua saúde?</li>
<li>Em que você trabalha e quanto ganha?</li>
<li>Quem são seus amigos? O que você faz nos fins de semana?</li>
<li>Como você se sente consigo mesmo?</li>
</ul>
<p>Agora escreva 3 coisas que você pode começar esta semana para chegar mais perto dessa versão.</p>
` }
  ]
});

CONTENT.challenges = [
 "Acorde no mesmo horário durante todo o desafio. Hoje, escolha esse horário.",
 "Caminhe ou treine por 30 minutos.",
 "Sem redes sociais até o meio-dia.",
 "Durma 7–8 horas. Deixe o celular fora do quarto.",
 "Limpe e organize seu quarto ou seu espaço.",
 "Cozinhe uma refeição saudável para você.",
 "Revisão: escreva 3 vitórias desta semana.",
 "Puxe conversa com um desconhecido (peça uma informação, comente algo).",
 "Vá sozinho a um lugar novo (um café, um parque, um museu).",
 "Banho gelado de 1 minuto no final do seu banho normal.",
 "Diga não para algo que você não quer fazer.",
 "Grave um áudio de 1 minuto falando das suas metas e escute.",
 "Renove o visual: corte de cabelo, roupa ou algo que te faça se sentir bem.",
 "Revisão: qual desafio foi mais difícil e por quê?",
 "Ligue para um amigo com quem você não fala há tempo.",
 "Organize um programa com os amigos (futebol, jantar, sair).",
 "Faça um elogio sincero para 3 pessoas diferentes.",
 "Ajude alguém sem esperar nada em troca.",
 "Entre em uma atividade em grupo (aula, esporte, voluntariado).",
 "Ouça alguém por 10 minutos sem falar de você.",
 "Revisão: quais pessoas te dão energia?",
 "Escreva sua visão para daqui a 1 ano (lição 'Sua visão para daqui a 1 ano').",
 "Defina 1 meta concreta para os próximos 90 dias.",
 "Dedique 1 hora a aprender uma habilidade útil.",
 "Revise suas finanças: anote as entradas e os gastos do mês.",
 "Leia 20 páginas de um livro.",
 "Corte um mau hábito durante o dia inteiro.",
 "Escreva uma carta para o seu eu do futuro.",
 "Planeje o próximo mês com 3 prioridades.",
 "Comemore: escreva no Diário quem você era no Dia 1 e quem você é hoje."
];
