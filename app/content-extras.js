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

/* ---------- UPSELL 2: QUÍMICA A DOIS ---------- */
CONTENT.modules.push({
  id: "x4", product: "upsell2", icon: "🔥", title: "Química a Dois",
  desc: "Como deixar ela realmente satisfeita e como durar mais na cama, com técnicas simples e respeitosas.",
  lessons: [
  { id: "x4l1", title: "O que ela realmente quer na hora H", min: 6, body: `
<p>Muito homem acha que satisfazer uma mulher é uma questão de tamanho, força ou duração. Na prática, o que mais pesa para a maioria das mulheres é outra coisa: <b>se sentir desejada, segura e sem pressa</b>.</p>
<h3>3 verdades que pouca gente conta</h3>
<ol>
<li><b>O desejo dela costuma ser "de resposta".</b> Em muitas mulheres a vontade não aparece do nada: ela vai crescendo com clima, carinho e atenção. Se você pula essa parte, ela começa "fria".</li>
<li><b>O corpo dela leva mais tempo.</b> Em média, a mulher precisa de bem mais estímulo e tempo para chegar ao clímax do que o homem. Por isso as preliminares não são "antes": são parte principal.</li>
<li><b>A cabeça manda.</b> Preocupação, insegurança com o corpo ou uma briga mal resolvida derrubam o desejo dela. Um ambiente de confiança vale mais que qualquer técnica.</li>
</ol>
<div class="tip">💡 Pense assim: o seu trabalho não é "fazer um show". É criar um momento em que ela relaxa, se sente admirada e tem espaço para sentir prazer.</div>
` },
  { id: "x4l2", title: "O clima começa horas antes", min: 5, body: `
<p>Para muitas mulheres, a noite boa começa de manhã. Pequenos gestos durante o dia aquecem o que acontece depois.</p>
<h3>O que fazer durante o dia</h3>
<ul>
<li><b>Elogio específico:</b> não "você é linda", e sim "esse vestido ficou incrível em você".</li>
<li><b>Toque sem cobrança:</b> abraço por trás, mão na cintura, carinho no cabelo, sem que tudo vire convite para sexo.</li>
<li><b>Ajuda de verdade:</b> uma mulher sobrecarregada dificilmente está com a cabeça livre para o desejo. Dividir as tarefas também é preliminar.</li>
<li><b>Uma mensagem leve de flerte:</b> "tô pensando em você desde cedo". Sem exagero e sem conteúdo explícito se ela não gosta disso.</li>
</ul>
<h3>O ambiente</h3>
<ul>
<li>Celulares longe, luz baixa, quarto arrumado, cheiro bom (banho tomado, perfume leve).</li>
<li>Uma música de fundo ajuda a tirar a tensão do silêncio.</li>
</ul>
<div class="ex"><b>Exercício:</b> escolha um dia desta semana e aplique os 4 gestos do dia, sem expectativa de nada à noite. Só observe como ela reage.</div>
` },
  { id: "x4l3", title: "Preliminares sem pressa", min: 7, body: `
<p>O erro número 1 dos homens é a pressa. Preliminar não é etapa para "passar rápido": é onde a maior parte do prazer dela acontece.</p>
<h3>Princípios</h3>
<ul>
<li><b>Comece longe do óbvio:</b> beijo, pescoço, costas, braços, coxas. Aumente a intensidade aos poucos.</li>
<li><b>Devagar e constante:</b> movimentos lentos e um ritmo previsível costumam funcionar melhor do que mudar toda hora.</li>
<li><b>Leia as reações:</b> respiração mais forte, corpo se aproximando, sons: sinal de que está bom, continue igual. Corpo tenso ou se afastando: diminua ou mude.</li>
<li><b>Atenção ao clitóris:</b> para a maioria das mulheres, é a principal fonte de prazer, e muitas não chegam ao orgasmo só com a penetração. Isso é normal, não é falha sua nem dela.</li>
<li><b>Mãos e boca contam:</b> com carinho, sem força excessiva e sempre de acordo com o que ela gosta.</li>
</ul>
<div class="tip">💡 Regra prática: quando você achar que já está bom, dê mais alguns minutos. Quase nenhuma mulher reclama de preliminar demais.</div>
` },
  { id: "x4l4", title: "Comunicação e consentimento na hora H", min: 5, body: `
<p>Nenhum homem nasce sabendo do que uma mulher específica gosta. Quem pergunta e ouve aprende rápido. Quem adivinha erra por anos.</p>
<h3>Como perguntar sem quebrar o clima</h3>
<ul>
<li>"Assim tá bom?"</li>
<li>"Mais devagar ou mais rápido?"</li>
<li>"Me mostra como você gosta."</li>
</ul>
<p>Fora do quarto, num momento tranquilo, vale uma conversa mais aberta: "o que você mais gosta quando a gente tá junto?", "tem alguma coisa que você queria experimentar? E alguma que você não curte?". Ouça sem julgar e sem se ofender.</p>
<h3>Consentimento é contínuo</h3>
<ul>
<li>Um "sim" no começo não vale para tudo. Fique atento a sinais de desconforto.</li>
<li>Um "não" ou "agora não" se respeita na hora, sem cara feia e sem insistência. Isso aumenta a confiança dela em você, e a confiança aumenta o desejo.</li>
</ul>
` },
  { id: "x4l5", title: "Por que alguns homens terminam rápido demais", min: 6, body: `
<p>Terminar antes do que gostaria é uma das queixas mais comuns entre os homens, em qualquer idade. Não é defeito de caráter e, na maioria dos casos, dá para melhorar muito com treino.</p>
<h3>As causas mais comuns</h3>
<ul>
<li><b>Ansiedade:</b> medo de falhar, primeira vez com a pessoa, muito tempo sem sexo.</li>
<li><b>Hábito:</b> anos se masturbando rápido "para terminar logo" ensinam o corpo a correr.</li>
<li><b>Respiração presa e corpo tenso:</b> aceleram a chegada do clímax.</li>
<li><b>Não perceber o ponto sem volta:</b> quando você nota, já passou.</li>
</ul>
<h3>A escala de 1 a 10</h3>
<p>Imagine sua excitação numa escala: 1 é nada, 10 é o orgasmo. Por volta do <b>8</b> fica o ponto sem volta. Todo o treino deste módulo serve para você <b>perceber quando chega no 6 ou 7</b> e conseguir baixar para 4 ou 5 antes de seguir.</p>
<div class="tip">⚕️ Procure um urologista ou um terapeuta sexual se terminar rápido acontece quase sempre (em até 1 ou 2 minutos), se começou de repente, se vem junto com dificuldade de ereção ou dor, ou se está te causando muito sofrimento. Existem tratamentos eficazes e seguros.</div>
` },
  { id: "x4l6", title: "Técnicas para durar mais", min: 8, body: `
<p>Treine primeiro sozinho, sem pressão. Depois leve para o momento a dois.</p>
<h3>1. Respiração pela barriga</h3>
<p>Respire devagar, enchendo a barriga, não o peito: 4 segundos inspirando, 6 expirando. Respiração lenta acalma o corpo e segura a excitação. Quando sentir que está subindo rápido, volte para ela.</p>
<h3>2. Para e recomeça</h3>
<p>Quando chegar perto do 7 na escala, pare totalmente o estímulo por 20 a 30 segundos, respire e espere baixar. Depois recomece. Repita 3 ou 4 vezes por treino. Com as semanas, o corpo aprende a ficar mais tempo na faixa alta sem passar do ponto.</p>
<h3>3. Aperto</h3>
<p>Variação da anterior: ao chegar perto do ponto, aperte com firmeza (sem machucar) a região logo abaixo da glande por alguns segundos, até a vontade diminuir.</p>
<h3>4. Exercícios de Kegel</h3>
<p>São os músculos que você usa para segurar o xixi. Contraia por 3 segundos, solte por 3 segundos, 10 vezes, 3 vezes ao dia. Em algumas semanas eles ficam mais fortes e você ganha mais controle. Não faça o exercício enquanto estiver urinando.</p>
<h3>5. Mudar o ritmo e a posição</h3>
<p>Na hora H, alterne: momentos mais lentos, pausas para beijar e voltar às preliminares, posições em que você fica menos estimulado. Pausa não é falha: para ela costuma ser até melhor.</p>
<h3>6. Ela primeiro</h3>
<p>Uma estratégia simples e generosa: capriche nas preliminares para que ela chegue ao prazer antes da penetração. Tira a pressão de você e deixa os dois satisfeitos.</p>
<div class="ex"><b>Plano de 21 dias:</b> Kegel todo dia + 3 treinos por semana de "para e recomeça" sozinho, anotando quantas pausas fez. A partir da 3ª semana, use a respiração e as pausas também a dois.</div>
` },
  { id: "x4l7", title: "O depois também conta", min: 4, body: `
<p>O que acontece depois do sexo define a lembrança que fica. Virar para o lado e pegar o celular apaga muito do que foi construído.</p>
<ul>
<li>Fique perto: abraço, carinho, conversa leve.</li>
<li>Diga algo verdadeiro: "adorei estar com você".</li>
<li>Se algo não saiu como você queria, não se desculpe demais nem faça drama. Bom humor e carinho resolvem quase tudo.</li>
<li>Em outro momento, pergunte o que ela mais gostou.</li>
</ul>
<div class="tip">💛 Química de verdade não é técnica perfeita. É atenção, generosidade e um homem tranquilo, que não tem medo de aprender com ela.</div>
` }
  ]
});

/* ---------- UPSELL 3: ROTEIRO DO REENCONTRO ---------- */
CONTENT.modules.push({
  id: "x5", product: "upsell3", icon: "☕", title: "Roteiro do Reencontro",
  desc: "O passo a passo do primeiro encontro depois de voltarem a conversar: quando propor, onde ir, o que falar e o que evitar.",
  lessons: [
  { id: "x5l1", title: "Ela está pronta para um encontro?", min: 5, body: `
<p>Propor cedo demais é o jeito mais rápido de voltar à estaca zero. Antes de chamar, confira os sinais.</p>
<h3>Sinais verdes</h3>
<ul>
<li>Vocês tiveram pelo menos 3 ou 4 conversas boas, em dias diferentes.</li>
<li>Ela também puxa assunto, faz perguntas e responde com vontade (não só "kkk" e "legal").</li>
<li>Ela ri, usa emoji, lembra de coisas que vocês viveram.</li>
<li>O tom é leve: ninguém está cobrando nada.</li>
</ul>
<h3>Sinais de esperar mais</h3>
<ul>
<li>Respostas curtas e demoradas, sempre você quem começa.</li>
<li>Ela disse claramente que precisa de espaço.</li>
<li>A última conversa terminou em discussão.</li>
</ul>
<div class="ex"><b>Exercício:</b> marque quantos sinais verdes você vê hoje. Com 3 ou mais, siga para a próxima lição. Com menos, volte à Rota e continue as conversas leves.</div>
` },
  { id: "x5l2", title: "Como fazer o convite", min: 5, body: `
<p>O convite certo é <b>leve, curto e fácil de aceitar</b>. Nada de "precisamos conversar sobre nós".</p>
<h3>As 3 regras do convite</h3>
<ol>
<li><b>Programa rápido e de dia:</b> café, sorvete, uma volta no parque. Nada de jantar romântico no primeiro.</li>
<li><b>Motivo natural:</b> uma lembrança, algo que ela gosta, devolver um objeto.</li>
<li><b>Saída fácil:</b> ela tem que poder dizer não sem se sentir mal.</li>
</ol>
<h3>Modelos</h3>
<ul>
<li>"Abriu uma cafeteria nova perto do seu trabalho que tem aquele bolo que você ama. Bora conhecer essa semana? Sem compromisso."</li>
<li>"Ainda tô com o seu livro aqui. Posso te entregar no sábado e a gente aproveita para tomar um café?"</li>
<li>"Vou dar uma caminhada no parque domingo de manhã. Se quiser ir junto, vai ser bom te ver."</li>
</ul>
<h3>Se ela disser não</h3>
<p>"Tranquilo, fica para outra hora." E pare por aí. Não pergunte o motivo, não insista e não mude de humor. Espere ao menos 1 ou 2 semanas de conversas leves antes de tentar de novo, uma única vez.</p>
` },
  { id: "x5l3", title: "Lugar, horário e visual", min: 4, body: `
<h3>O lugar ideal</h3>
<ul>
<li>Público, tranquilo e onde dá para conversar (nada de balada ou bar barulhento).</li>
<li>Perto para ela. Facilite a vida dela.</li>
<li>Evite os lugares "de vocês" no primeiro encontro: trazem a carga do passado. Deixe para depois.</li>
</ul>
<h3>Duração</h3>
<p>Planeje entre <b>60 e 90 minutos</b>. Encontro curto e bom deixa vontade de repetir. Encontro longo demais corre o risco de cair em assunto pesado.</p>
<h3>Visual</h3>
<ul>
<li>Roupa que você usaria num dia bom, limpa e que caia bem. Não precisa terno.</li>
<li>Cabelo e barba feitos, perfume leve.</li>
<li>Chegue 5 minutos antes. Atraso passa descaso; chegar muito cedo passa ansiedade.</li>
</ul>
<div class="tip">💡 Sem álcool, ou no máximo uma bebida. Você precisa estar no controle do que fala.</div>
` },
  { id: "x5l4", title: "Os primeiros 10 minutos", min: 5, body: `
<p>Os primeiros minutos definem o tom de todo o encontro. O objetivo é um só: <b>ela relaxar</b>.</p>
<ul>
<li><b>Cumprimento:</b> deixe ela decidir entre abraço e beijo no rosto. Abra os braços de leve e siga o que ela fizer.</li>
<li><b>Sorria e fale devagar.</b> Ela também está nervosa.</li>
<li><b>Um elogio leve:</b> "Você tá ótima. Que bom te ver." E pronto, sem exagero.</li>
<li><b>Comece pelo presente:</b> o lugar, o dia dela, algo engraçado que aconteceu no caminho.</li>
</ul>
<h3>Proibido nos primeiros 10 minutos</h3>
<ul>
<li>Falar do término.</li>
<li>Perguntar se ela está saindo com alguém.</li>
<li>Contar o quanto você sofreu.</li>
</ul>
` },
  { id: "x5l5", title: "O roteiro da conversa", min: 7, body: `
<p>Pense no encontro em 3 blocos. Não é para decorar: é para você nunca ficar perdido.</p>
<h3>Bloco 1 · Leve (primeiros 20 min)</h3>
<ul>
<li>"Como tá o trabalho? Aquela história do seu chefe melhorou?"</li>
<li>"Viajou para algum lugar nesses meses?"</li>
<li>"Viu aquela série que todo mundo tá falando?"</li>
</ul>
<h3>Bloco 2 · A vida de vocês hoje (20 a 30 min)</h3>
<ul>
<li>Conte suas novidades reais: treino, curso, projeto, viagem. Sem se exibir e sem parecer que está "provando" algo.</li>
<li>Pergunte dos planos dela: "o que você tá querendo para esse ano?"</li>
<li>Escute mais do que fala. Faça uma pergunta a partir do que ela respondeu.</li>
</ul>
<h3>Bloco 3 · Uma lembrança boa (final)</h3>
<ul>
<li>Uma memória leve e engraçada de vocês: "lembra quando a gente se perdeu indo para a praia?"</li>
<li>Ria junto e não transforme em "por que a gente estragou tudo".</li>
</ul>
<div class="tip">💡 Se a conversa travar, volte para uma pergunta aberta sobre ela. Pessoas gostam de quem se interessa de verdade pela vida delas.</div>
` },
  { id: "x5l6", title: "Se ela quiser falar do passado", min: 5, body: `
<p>Às vezes ela mesma traz o assunto. Essa é a hora de mostrar a mudança, não de vencer a discussão.</p>
<ul>
<li><b>Escute até o fim</b>, sem interromper e sem se defender.</li>
<li><b>Reconheça:</b> "Você tem razão. Eu não te ouvia e isso te machucou."</li>
<li><b>Mostre o que mudou</b> com fatos, não com promessas: "Tô fazendo terapia", "aprendi a respirar antes de responder".</li>
<li><b>Não cobre nada de volta:</b> nada de "mas você também…".</li>
<li><b>Não peça para voltar</b> neste encontro. Deixe a conversa respirar.</li>
</ul>
<p>Se a conversa esquentar, proponha com calma: "acho que essa conversa merece um momento com mais calma. Topa deixar para outro dia?"</p>
` },
  { id: "x5l7", title: "Como encerrar e o que fazer depois", min: 5, body: `
<h3>Encerre no ponto alto</h3>
<p>Quando a conversa estiver boa e vocês rindo, é a hora: "Preciso ir, mas adorei te ver de verdade." Sair no melhor momento deixa vontade de repetir.</p>
<h3>Depois do encontro</h3>
<ul>
<li>Uma mensagem curta no mesmo dia ou no dia seguinte: "Foi muito bom te ver hoje. Obrigado pelo café 😊". Só uma.</li>
<li>Não analise cada resposta dela nem mande mensagens seguidas.</li>
<li>Espere uns 5 a 7 dias de conversas leves antes de propor o segundo encontro.</li>
</ul>
<h3>Segundo e terceiro encontros</h3>
<ul>
<li>Pode ser um pouco mais longo e mais pessoal: almoço, cinema, uma atividade juntos.</li>
<li>Agora sim dá para ir a um lugar especial de vocês.</li>
<li>Continue sem pressa: a confiança se reconstrói em vários encontros, não em um.</li>
</ul>
` },
  { id: "x5l8", title: "A conversa sobre voltar", min: 6, body: `
<p>Depois de alguns encontros bons, chega o momento de conversar sobre o que vocês são. O ideal é que essa conversa surja naturalmente, e muitas vezes é ela quem puxa.</p>
<h3>Sinais de que chegou a hora</h3>
<ul>
<li>Vocês se veem com frequência e ela também propõe encontros.</li>
<li>Já existe carinho físico de novo.</li>
<li>Ela pergunta sobre o futuro ou sobre o que você sente.</li>
</ul>
<h3>Como conduzir</h3>
<ul>
<li>Em lugar calmo e reservado, sem pressa.</li>
<li>Fale do que você sente e do que aprendeu, sem pressão: "Gosto muito do que a gente tá construindo de novo. Queria saber como você se sente."</li>
<li>Escute a resposta dela. Se ela precisar de tempo, dê o tempo.</li>
<li>Se vocês decidirem tentar de novo, combinem desde o começo o que vai ser diferente (o Plano Anti-Recaída ajuda muito nessa fase).</li>
</ul>
<div class="tip">💛 Se ela disser que prefere ficar como amigos ou seguir separada, respeite. Você sai dessa fase como um homem melhor, e isso ninguém tira de você.</div>
` }
  ]
});

/* ---------- ORDER BUMP 4: REDES SOCIAIS SEM ERRO ---------- */
CONTENT.modules.push({
  id: "x6", product: "bump4", icon: "📱", title: "Redes Sociais sem Erro",
  desc: "O que postar, o que nunca postar e como parar de vigiar o perfil dela durante a reconquista.",
  lessons: [
  { id: "x6l1", title: "Por que as redes podem estragar tudo", min: 4, body: `
<p>Depois de um término, as redes sociais viram uma vitrine. Ela vê o que você posta, e você fica tentado a ver tudo o que ela posta.</p>
<p>O problema: quase tudo o que um homem faz nas redes logo depois do término passa a mesma mensagem, <b>"eu ainda não superei"</b>. Indireta, story triste, música de sofrência, curtida às 3 da manhã.</p>
<p>A regra deste guia é simples: <b>suas redes mostram a sua vida, não o seu término.</b></p>
<div class="tip">💡 Você não precisa sumir das redes. Precisa só parar de usar as redes para falar com ela.</div>
` },
  { id: "x6l2", title: "O que nunca postar", min: 5, body: `
<ul class="no">
<li><b>Indiretas:</b> frases sobre traição, falsidade, "tem gente que…". Ela sabe que é para ela, e isso afasta.</li>
<li><b>Músicas e frases de sofrência:</b> mostram que você ainda está no fundo do poço.</li>
<li><b>Fotos de vocês dois</b> repostadas, "lembranças" e contagem de dias.</li>
<li><b>Fotos com outras mulheres para provocar ciúmes.</b> Além de não funcionar, é desonesto com todo mundo, inclusive com você.</li>
<li><b>Desabafos sobre o término</b>, xingamentos ou detalhes do que aconteceu.</li>
<li><b>Posts de madrugada</b> depois de beber.</li>
</ul>
<div class="ex"><b>Teste antes de postar:</b> "Eu postaria isso se ela não existisse?" Se a resposta for não, não poste.</div>
` },
  { id: "x6l3", title: "O que postar (e com que frequência)", min: 5, body: `
<p>Poste a sua vida real, do jeito que ela está sendo reconstruída. Sem exagero e sem encenação.</p>
<ul>
<li><b>Coisas que você está fazendo:</b> treino, trabalho, um curso, um passeio, uma comida que você fez.</li>
<li><b>Pessoas que importam:</b> amigos, família, seu cachorro.</li>
<li><b>Evolução:</b> um projeto que você terminou, um lugar novo que você conheceu.</li>
</ul>
<h3>Frequência</h3>
<p>Mantenha o seu ritmo normal. Se você postava 1 story por semana e passa a postar 10 por dia, fica claro que é para alguém ver.</p>
<div class="tip">💡 Tudo o que você postar precisa ser verdade. O objetivo não é parecer feliz, é <b>estar</b> construindo uma vida boa de novo.</div>
` },
  { id: "x6l4", title: "Como parar de vigiar o perfil dela", min: 6, body: `
<p>Olhar os stories dela, conferir quem curtiu, ver se ela está online… Cada olhada reabre a ferida e te deixa ansioso para mandar mensagem.</p>
<h3>O plano em 4 passos</h3>
<ol>
<li><b>Silencie os stories e os posts dela.</b> Você não precisa desfazer a amizade nem bloquear: só silenciar. Ela não fica sabendo.</li>
<li><b>Tire o app da tela inicial</b> por 15 dias. Quanto mais difícil abrir, menos você abre.</li>
<li><b>Troque o hábito:</b> quando der vontade de olhar, faça outra coisa por 5 minutos (água, 10 flexões, uma mensagem para um amigo).</li>
<li><b>Anote a vontade</b> no diário do app em vez de agir. A vontade passa em poucos minutos.</li>
</ol>
<div class="ex"><b>Exercício:</b> silencie o perfil dela agora, antes de sair desta lição.</div>
` },
  { id: "x6l5", title: "Situações delicadas", min: 6, body: `
<h3>Ela viu o seu story</h3>
<p>Não significa nada além de que ela viu. Não mande mensagem por causa disso e não comente com ninguém que ela "está de olho".</p>
<h3>Ela curtiu ou comentou algo seu</h3>
<p>Responda o comentário com naturalidade e simpatia, como responderia a qualquer pessoa. Não transforme isso numa conversa longa no direct no mesmo dia.</p>
<h3>Ela postou com outro homem</h3>
<p>Dói. Respire, feche o app e não reaja. Nada de indireta, nada de print para amigos. Use o botão 🆘 do app se precisar. A decisão de seguir em frente é dela, e você continua cuidando da sua vida.</p>
<h3>Ela te bloqueou ou deixou de seguir</h3>
<p>Respeite. Não crie outro perfil, não peça para amigos olharem por você. Bloqueio é um limite, e respeitar limite é o que um homem maduro faz.</p>
<h3>Devo apagar as fotos de vocês?</h3>
<p>Não precisa decidir agora. Se olhar para elas te faz mal, arquive (some do perfil sem apagar). Evite apagar tudo de uma vez num dia de raiva.</p>
` }
  ]
});

/* ---------- ORDER BUMP 5: A PRIMEIRA LIGAÇÃO ---------- */
CONTENT.modules.push({
  id: "x7", product: "bump5", icon: "📞", title: "A Primeira Ligação",
  desc: "Como conduzir a primeira ligação ou chamada de vídeo quando ela aceitar conversar.",
  lessons: [
  { id: "x7l1", title: "Quando é hora de ligar", min: 4, body: `
<p>A ligação vem <b>depois</b> que as mensagens voltaram a fluir. Ligar cedo demais, quando ela ainda responde seco, costuma assustar.</p>
<h3>Sinais de que já dá para ligar</h3>
<ul>
<li>Ela responde com mensagens completas e às vezes puxa assunto.</li>
<li>Vocês já riram juntos por mensagem.</li>
<li>Ela mandou áudio, ou aceitaria um.</li>
</ul>
<h3>Como propor</h3>
<p>Nunca ligue do nada. Pergunte antes, de forma leve: "Essa história é longa demais pra digitar kkk. Posso te ligar 5 minutinhos mais tarde?"</p>
<div class="tip">💡 Se ela disser que agora não dá, responda "Tranquilo! Fica pra outro dia 😊" e siga com as mensagens normais. Sem insistir.</div>
` },
  { id: "x7l2", title: "Antes de ligar: prepare 3 assuntos", min: 4, body: `
<p>O nervosismo faz a cabeça dar branco. Por isso, antes de ligar, anote 3 assuntos leves:</p>
<ol>
<li><b>Algo da vida dela</b> que ela comentou por mensagem (o trabalho novo, a viagem, a família).</li>
<li><b>Algo bom da sua vida</b> agora (sem exagerar e sem se gabar).</li>
<li><b>Uma lembrança engraçada</b> ou uma coisa leve que vocês têm em comum (uma série, um lugar, um amigo).</li>
</ol>
<p>Escolha um lugar tranquilo, sem barulho e sem ninguém por perto. E não ligue depois de beber.</p>
<div class="ex"><b>Exercício:</b> escreva agora os seus 3 assuntos no diário do app.</div>
` },
  { id: "x7l3", title: "Durante a ligação", min: 6, body: `
<h3>Os primeiros 30 segundos</h3>
<p>Comece leve e com um sorriso na voz: "Oi! Que bom ouvir sua voz. E aí, como foi o dia?"</p>
<h3>Durante a conversa</h3>
<ul>
<li><b>Escute mais do que fala.</b> Faça perguntas abertas e se interesse de verdade pelas respostas.</li>
<li><b>Fale de você com leveza</b>, mostrando o que você está fazendo de bom.</li>
<li><b>Ria junto.</b> A ligação boa é a que lembra a vocês dois por que era bom conversar.</li>
</ul>
<h3>O que evitar</h3>
<ul class="no">
<li>Falar do término, cobrar explicações ou pedir para voltar.</li>
<li>Perguntar se ela está saindo com alguém.</li>
<li>Monólogo sobre como você sofreu.</li>
<li>Ficar horas no telefone na primeira vez.</li>
</ul>
<div class="tip">💡 Se ela mesma puxar o assunto do relacionamento, escute com calma e responda com sinceridade, sem pressão: "Eu aprendi muito com tudo isso. Mas hoje eu queria mesmo era saber de você."</div>
` },
  { id: "x7l4", title: "Chamada de vídeo", min: 4, body: `
<p>Se a conversa evoluir para vídeo, alguns cuidados simples fazem diferença:</p>
<ul>
<li><b>Luz de frente</b> (uma janela ou uma luminária na sua frente, não atrás).</li>
<li><b>Fundo arrumado:</b> nada de cama bagunçada ou pilha de roupa.</li>
<li><b>Celular na altura dos olhos</b>, apoiado, sem ficar balançando.</li>
<li><b>Cuidado básico:</b> banho tomado, camiseta limpa. Não precisa produção.</li>
</ul>
<p>Na chamada de vídeo vale tudo o que vale para a ligação: leve, curta, sem pressão.</p>
` },
  { id: "x7l5", title: "Como encerrar e o que fazer depois", min: 5, body: `
<h3>Encerre no ponto alto</h3>
<p>Com 15 a 20 minutos, quando a conversa estiver boa, encerre: "Adorei conversar com você. Vou deixar você ir, mas foi muito bom." Sair no melhor momento deixa vontade de repetir.</p>
<h3>Depois da ligação</h3>
<ul>
<li>No máximo uma mensagem curta: "Foi muito bom falar com você 😊".</li>
<li>Não ligue de novo no dia seguinte. Volte às mensagens normais por alguns dias.</li>
<li>Se a ligação foi boa, a próxima pode ser um pouco mais longa, e depois de algumas boas conversas, um encontro (veja o Roteiro do Reencontro, se você tiver).</li>
</ul>
<h3>E se a ligação foi estranha?</h3>
<p>Acontece, principalmente na primeira. Não peça desculpas nem fique analisando. Volte às mensagens leves e tente de novo em uma ou duas semanas.</p>
` }
  ]
});
