/* =========================================================
   PROTOCOLO DA RECONQUISTA — CONTEÚDO PRINCIPAL
   product: "core" (produto principal)
   ========================================================= */
window.CONTENT = window.CONTENT || { modules: [], route: [], messages: [], challenges: [] };

CONTENT.modules.push(
{
  id: "m1", product: "core", icon: "🧭", title: "Comece Aqui: Seu Diagnóstico",
  desc: "Entenda o que aconteceu, o que não fazer a partir de hoje e qual é o seu verdadeiro objetivo.",
  lessons: [
  { id: "m1l1", title: "Boas-vindas: como usar o seu protocolo", min: 4, body: `
<p>Se você está aqui, é porque algo quebrou e você quer consertar. Antes de qualquer mensagem, quero que você entenda como este protocolo funciona, pra usar do jeito certo.</p>
<h3>As 3 regras do protocolo</h3>
<ol>
<li><b>Primeiro você, depois ela.</b> Os primeiros dias não são pra reconquistar: são pra você parar de errar e recuperar sua estabilidade. Ninguém quer voltar com alguém desesperado.</li>
<li><b>Um passo por dia.</b> Siga a <b>Rota de 15 Dias</b>. Cada dia tem uma tarefa concreta. Não pule etapas, mesmo morrendo de vontade de mandar mensagem.</li>
<li><b>Quem decide é ela.</b> Seu trabalho é virar a melhor versão de você e abrir uma porta de forma madura. O que ela vai fazer com essa porta é decisão dela, e respeitar isso faz parte do que te torna atraente.</li>
</ol>
<h3>Como o app está organizado</h3>
<ul>
<li><b>Módulos:</b> as aulas do protocolo, em ordem.</li>
<li><b>Rota 15 Dias:</b> seu plano diário, com tarefas pra ir marcando.</li>
<li><b>Mensagens:</b> modelos prontos pra copiar e adaptar.</li>
<li><b>🆘 Botão de emergência:</b> use toda vez que bater vontade de mandar mensagem no impulso.</li>
<li><b>Diário:</b> escreva o que você está sentindo. Vai te ajudar mais do que você imagina.</li>
</ul>
<div class="tip">💡 Vá no seu ritmo, mas seja constante. 15 minutos por dia já bastam.</div>
<div class="ex"><b>Sua primeira tarefa:</b> abra o Diário e responda: <i>"O que eu quero de verdade: que ela volte ou parar de me sentir assim? Ou as duas coisas?"</i></div>
` },
  { id: "m1l2", title: "O apagão emocional: o que se passa na cabeça dela", min: 6, body: `
<p>Quando um relacionamento termina, quase nunca é porque o amor sumiu de um dia pro outro. O mais comum é que, com o tempo, as emoções negativas (brigas, frustração, se sentir ignorada ou pressionada) foram se acumulando até cobrir as positivas.</p>
<p>A gente chama isso de <b>apagão emocional</b>: ela ainda guarda lembranças boas com você, mas hoje, quando pensa em você, a primeira coisa que aparece é o cansaço, a última briga ou a sensação de que "não estava mais dando certo".</p>
<h3>Por que insistir piora tudo</h3>
<p>Cada mensagem desesperada, cada "por favor, vamos conversar", cada ligação às 2 da manhã <b>confirma</b> na cabeça dela que terminar foi a decisão certa. Não porque você seja uma pessoa ruim, mas porque essa sua versão ansiosa e insistente é justamente a que ela queria deixar pra trás.</p>
<h3>O que realmente pode mudar a situação</h3>
<ul>
<li><b>Distância:</b> pra que as emoções negativas percam força.</li>
<li><b>Mudança de verdade:</b> pra que, quando ela te reencontrar, veja alguém diferente de quem ela deixou.</li>
<li><b>Um reencontro com emoções boas:</b> conversas leves, sem pressão, que lembrem por que ela se apaixonou por você.</li>
</ul>
<div class="tip">⚠️ Nada disso é truque pra controlar o que ela sente. É criar as condições pra que, se ainda existir alguma coisa, ela tenha espaço pra aparecer.</div>
<div class="ex"><b>Exercício:</b> no Diário, escreva as 3 situações que mais desgastaram o relacionamento. Seja honesto: qual foi a sua parte em cada uma?</div>
` },
  { id: "m1l3", title: "O que você NÃO vai fazer a partir de hoje", min: 5, body: `
<p>Antes de fazer qualquer coisa pra reconquistá-la, você precisa parar de fazer o que afasta ela. Esta lista é um compromisso com você mesmo.</p>
<h3>A partir de hoje, você NÃO vai:</h3>
<ul class="no">
<li>Mandar textão explicando o que você sente.</li>
<li>Implorar, chorar ou pedir "uma última chance".</li>
<li>Mandar mensagem bêbado ou de madrugada.</li>
<li>Olhar as redes sociais dela de hora em hora (nem as das amigas).</li>
<li>Perguntar pros amigos ou parentes dela o que ela anda fazendo.</li>
<li>Postar indireta ou foto "pra ela ver".</li>
<li>Aparecer sem avisar na casa, no trabalho ou nos lugares que ela frequenta.</li>
<li>Falar mal dela pros conhecidos em comum.</li>
</ul>
<p>Se você já fez algumas dessas coisas: calma, quase todo mundo faz. O importante é parar <b>hoje</b>.</p>
<div class="tip">🆘 Quando sentir que vai quebrar uma regra, abra o <b>Botão de emergência</b> do app antes de fazer qualquer coisa.</div>
<div class="ex"><b>Exercício:</b> silencie (não bloqueie) as redes sociais dela e arquive a conversa de vocês pra não ficar vendo toda hora.</div>
` },
  { id: "m1l4", title: "Seu verdadeiro objetivo", min: 4, body: `
<p>Vamos ser honestos: ninguém pode te garantir que ela vai voltar. Quem disser o contrário está mentindo. O que dá pra fazer é <b>aumentar ao máximo as suas chances</b> e, aconteça o que acontecer, fazer você sair dessa como um homem mais forte.</p>
<h3>Você tem dois objetivos ao mesmo tempo</h3>
<ol>
<li><b>Abrir a porta:</b> fazer as coisas direito pra que ela tenha motivos reais pra querer voltar a falar com você.</li>
<li><b>Ficar bem independente do resultado:</b> recuperar sua paz, sua autoestima e sua vida.</li>
</ol>
<p>O curioso é que o objetivo 2 é o que mais ajuda o objetivo 1. Um homem tranquilo, com vida própria e que não depende de uma resposta é muito mais atraente do que um que vive grudado no celular.</p>
<div class="ex"><b>Exercício:</b> complete no Diário: <i>"Daqui a 15 dias, quero ser um homem que ________."</i></div>
` }
  ]
},
{
  id: "m2", product: "core", icon: "✉️", title: "A Mensagem Restauradora",
  desc: "Como e quando retomar o contato depois do silêncio.",
  lessons: [
  { id: "m2l1", title: "Quando mandar a primeira mensagem", min: 5, body: `
<p>A primeira mensagem depois do silêncio é o momento mais delicado do protocolo. Se você manda cedo demais ou com a energia errada, fecha a porta. Se faz do jeito certo, abre.</p>
<h3>Regra do silêncio</h3>
<ul>
<li><b>Término há menos de 1 mês:</b> no mínimo 10–14 dias sem contato (a Rota de 15 Dias te guia).</li>
<li><b>Entre 1 e 3 meses:</b> se já houve silêncio, você pode mandar mensagem quando completar o Dia 10 da Rota.</li>
<li><b>Mais de 3 meses:</b> o silêncio já existe. Foque na mudança e mande mensagem quando se sentir estável.</li>
</ul>
<h3>Sinais de que você está pronto</h3>
<ul>
<li>Você consegue pensar nela sem dar aquele aperto no estômago.</li>
<li>Se ela não respondesse, ia doer, mas não ia te destruir.</li>
<li>Tem coisas boas acontecendo na sua vida que não dependem dela.</li>
</ul>
<div class="tip">💡 Se vocês têm filhos, dívidas ou assuntos práticos em comum, o silêncio é só emocional: responda o que for prático de forma breve e gentil.</div>
` },
  { id: "m2l2", title: "A estrutura da Mensagem Restauradora", min: 6, body: `
<p>A Mensagem Restauradora tem um único objetivo: fazer ela sentir algo positivo ao ver seu nome de novo. Não é pra falar do relacionamento, não é pra pedir nada.</p>
<h3>As 4 características</h3>
<ol>
<li><b>Curta:</b> de 1 a 3 linhas.</li>
<li><b>Leve:</b> sem drama, sem "tô com saudade", sem "precisamos conversar".</li>
<li><b>Com um motivo natural:</b> uma lembrança, algo que você viu, uma notícia que ela ia curtir.</li>
<li><b>Sem pressão:</b> ela pode responder ou não, sem se sentir culpada.</li>
</ol>
<h3>Exemplos</h3>
<div class="msg">"Passei hoje naquela padaria da esquina onde você sempre pedia o pão de queijo e lembrei de você 😄 Espero que esteja tudo bem por aí."</div>
<div class="msg">"Vi que saiu a temporada nova daquela série que a gente nunca terminou. Até hoje não sei como acaba kkkk. Espero que esteja tudo certo contigo."</div>
<div class="msg">"Fiquei sabendo que [algo bom que aconteceu com ela]. Fiquei muito feliz por você, você merece demais."</div>
<h3>O que fazer depois</h3>
<ul>
<li><b>Se ela responder de boa:</b> converse um pouco, mantenha o tom leve e <b>seja você quem encerra a conversa</b> primeiro, num momento bom.</li>
<li><b>Se ela responder seca:</b> responda de forma gentil e curta. Não insista. Espere pelo menos 7 dias.</li>
<li><b>Se ela não responder:</b> não mande outra. Siga com sua vida e sua Rota. Mais pra frente você pode tentar de novo, uma única vez.</li>
</ul>
` },
  { id: "m2l3", title: "Como manter uma conversa que aproxima vocês", min: 5, body: `
<p>Se ela respondeu, parabéns: a porta se entreabriu. Agora o importante é não estragar tudo com ansiedade.</p>
<h3>Faça assim</h3>
<ul>
<li>Responda com calma. Não precisa responder em 10 segundos, mas também não faça joguinho de "esperar 3 horas".</li>
<li>Pergunte sobre a vida dela e escute de verdade.</li>
<li>Conte coisas boas da sua vida, sem se exibir.</li>
<li>Use o humor que vocês tinham.</li>
<li>Encerre você as conversas enquanto estão num ponto alto: "Tenho que ir agora, mas adorei falar contigo 😊".</li>
</ul>
<h3>Evite</h3>
<ul class="no">
<li>Falar do término ou de "nós dois" nas primeiras conversas.</li>
<li>Perguntar se ela está saindo com alguém.</li>
<li>Mandar 5 mensagens seguidas se ela não responde.</li>
</ul>
<div class="tip">💡 O objetivo desta etapa é que conversar com você volte a ser gostoso. O reencontro vem depois.</div>
` }
  ]
},
{
  id: "m3", product: "core", icon: "🤲", title: "A Desculpa Invisível",
  desc: "Como pedir desculpas de verdade, sem pressão e sem exigir nada em troca.",
  lessons: [
  { id: "m3l1", title: "Por que suas desculpas não funcionaram", min: 5, body: `
<p>Se você já pediu desculpas e não adiantou, provavelmente foi por um destes motivos:</p>
<ul>
<li>A desculpa vinha com um pedido: "me perdoa <b>e volta</b>".</li>
<li>Vinha com um "mas": "desculpa, <b>mas</b> você também…".</li>
<li>Era sobre como você se sente, não sobre como ela se sentiu.</li>
<li>Você repetiu tantas vezes que perdeu o valor.</li>
</ul>
<p>A <b>Desculpa Invisível</b> tem esse nome porque não carrega nenhuma intenção escondida. Não é uma ferramenta pra conseguir alguma coisa: é um ato de maturidade. E é justamente por isso que é a que mais causa impacto.</p>
` },
  { id: "m3l2", title: "Como escrever a Desculpa Invisível", min: 7, body: `
<h3>Os 4 elementos</h3>
<ol>
<li><b>Reconhecer o que foi concreto:</b> diga exatamente o que você fez, sem diminuir.</li>
<li><b>Reconhecer o impacto:</b> mostre que entende como aquilo fez ela se sentir.</li>
<li><b>Mostrar a mudança:</b> o que você está fazendo pra não repetir (só se for verdade).</li>
<li><b>Liberar ela:</b> deixe claro que você não espera nada em troca.</li>
</ol>
<h3>Exemplo</h3>
<div class="msg">"Andei pensando bastante e queria te falar uma coisa, sem esperar nada em troca. Percebi que muitas vezes eu não te escutei e te fiz sentir que as suas coisas não importavam. Entendo que isso te cansou e te machucou. Tô trabalhando nisso, de verdade. Só queria que você soubesse. Não precisa responder. Te desejo tudo de bom."</div>
<h3>Quando mandar</h3>
<ul>
<li>Depois do período de silêncio (Rota de 15 Dias, do Dia 8 em diante).</li>
<li>Uma única vez. Não se repete.</li>
<li>Se o relacionamento terminou por traição ou mentira grave, a desculpa é ainda mais importante, mas saiba que ela pode precisar de muito mais tempo, ou pode não voltar. Respeite isso.</li>
</ul>
<div class="ex"><b>Exercício:</b> escreva sua desculpa no Diário. Leia de novo no dia seguinte. Se tiver um "mas" ou um pedido, reescreva.</div>
` }
  ]
},
{
  id: "m4", product: "core", icon: "🚫", title: "As 6 Palavras Proibidas",
  desc: "Palavras e frases que destroem qualquer conversa com a sua ex.",
  lessons: [
  { id: "m4l1", title: "As 6 palavras que você nunca deve usar", min: 6, body: `
<p>Tem palavras que, ditas depois de um término, geram rejeição na hora. Não porque sejam ruins em si, mas pelo que elas comunicam.</p>
<ol>
<li><b>"Preciso"</b> — "Preciso falar com você", "preciso de você". Passa dependência e pressão. <i>Melhor:</i> "Eu gostaria…", "se você estiver a fim…".</li>
<li><b>"Mas"</b> — "Desculpa, mas…". Apaga tudo o que você disse antes. <i>Melhor:</i> termine a frase no "desculpa".</li>
<li><b>"Sempre" / "Nunca"</b> — "Você sempre faz a mesma coisa", "você nunca me escutou". Generaliza e deixa ela na defensiva. <i>Melhor:</i> fale de situações concretas.</li>
<li><b>"Por quê?"</b> — "Por que você fez isso comigo?", "por que não responde?". Soa como interrogatório. <i>Melhor:</i> não exija explicações.</li>
<li><b>"Volta"</b> — "Por favor, volta", "vamos voltar". Pedir isso diretamente nesta etapa quase sempre resulta num "não". <i>Melhor:</i> deixe a reconexão acontecer naturalmente.</li>
<li><b>"Deveria"</b> — "Você deveria me dar outra chance", "você deveria pensar melhor". Ninguém gosta que digam o que sentir. <i>Melhor:</i> respeite a decisão dela.</li>
</ol>
<div class="tip">💡 Antes de mandar qualquer mensagem, confira se ela tem alguma dessas 6 palavras.</div>
` }
  ]
},
{
  id: "m5", product: "core", icon: "🧲", title: "Técnica do Magnetismo",
  desc: "Como se tornar um homem atraente de verdade: calma, presença e segurança.",
  lessons: [
  { id: "m5l1", title: "O que é magnetismo (e o que não é)", min: 5, body: `
<p>Magnetismo não é truque nem frase mágica. É a sensação que passa um homem que está em paz consigo mesmo. Essa calma atrai, porque a maioria das pessoas vive ansiosa.</p>
<h3>Os 3 pilares</h3>
<ol>
<li><b>Calma:</b> você não reage no impulso. Responde quando está tranquilo.</li>
<li><b>Direção:</b> você tem objetivos e projetos que importam pra você.</li>
<li><b>Presença:</b> quando está com alguém, está de verdade: escuta, olha nos olhos, não fica no celular.</li>
</ol>
<p>Ela se apaixonou por uma versão sua que tinha essas coisas. Com o tempo, a rotina e os problemas, provavelmente elas foram se apagando. A boa notícia: dá pra recuperar.</p>
` },
  { id: "m5l2", title: "Exercícios diários de magnetismo", min: 6, body: `
<h3>Pratique todo dia</h3>
<ul>
<li><b>Respiração 4-6:</b> inspire por 4 segundos, expire por 6. Cinco minutos ao acordar.</li>
<li><b>A regra dos 10 minutos:</b> antes de responder uma mensagem que te tira do sério, espere 10 minutos.</li>
<li><b>Postura:</b> costas retas, ombros relaxados, olhar pra frente. Parece simples, mas muda como você se sente e como te enxergam.</li>
<li><b>Falar mais devagar:</b> gente segura não fala atropelando.</li>
<li><b>Um "sim" pra você mesmo:</b> todo dia faça uma coisa só porque te faz bem (treinar, ler, encontrar um amigo).</li>
</ul>
<div class="ex"><b>Desafio:</b> marque na Rota cada dia em que você fez a respiração 4-6. No dia 15 você vai notar a diferença.</div>
` }
  ]
},
{
  id: "m6", product: "core", icon: "🌟", title: "Vida Própria: a mudança que ela percebe",
  desc: "Construa uma vida que valha a pena, de verdade. Não pra mostrar pra ela: pra você.",
  lessons: [
  { id: "m6l1", title: "Por que sua vida própria é o seu melhor argumento", min: 5, body: `
<p>Muitos programas mandam você postar foto com outras mulheres pra causar ciúmes. A gente não vai fazer isso. Ciúme fabricado pode até gerar uma reação rápida, mas destrói a confiança, e sem confiança nenhum relacionamento dura.</p>
<p>O que funciona de verdade é mais simples e mais poderoso: <b>sua vida melhorar de verdade</b>. Quando isso acontece, dá pra perceber: no jeito que você fala, no que você conta, na sua energia. E se ela ficar sabendo por amigos ou te encontrar por acaso, vai ver alguém que está bem, não alguém fazendo cena.</p>
<h3>As 4 áreas da sua vida própria</h3>
<ul>
<li><b>Corpo:</b> treinar, dormir bem, comer melhor.</li>
<li><b>Pessoas:</b> amigos, família, gente nova.</li>
<li><b>Propósito:</b> trabalho, estudos, um projeto.</li>
<li><b>Prazer:</b> um hobby, algo que faça você perder a noção do tempo.</li>
</ul>
` },
  { id: "m6l2", title: "Seu plano de vida própria em 15 dias", min: 5, body: `
<p>Escolha uma ação concreta por área e se comprometa a fazer durante os 15 dias da Rota:</p>
<ul>
<li><b>Corpo:</b> ex.: caminhar ou treinar 30 minutos, 4 vezes por semana.</li>
<li><b>Pessoas:</b> ex.: encontrar um amigo duas vezes por semana.</li>
<li><b>Propósito:</b> ex.: dedicar 1 hora por dia a um curso ou projeto parado.</li>
<li><b>Prazer:</b> ex.: voltar pro violão, pro futebol, pra cozinha…</li>
</ul>
<div class="tip">💡 Sobre as redes: você pode postar se estiver a fim, mas poste sua vida real, não encenação pra ela ver. Na dúvida, pergunte a si mesmo: "eu postaria isso se ela não existisse?"</div>
<div class="ex"><b>Exercício:</b> escreva no Diário suas 4 ações. Toda noite, confira se você cumpriu.</div>
` }
  ]
},
{
  id: "m7", product: "core", icon: "🔮", title: "O Mistério Irresistível",
  desc: "Menos é mais: pare de estar sempre à disposição e recupere o seu valor.",
  lessons: [
  { id: "m7l1", title: "Por que estar sempre disponível joga contra você", min: 5, body: `
<p>No relacionamento, provavelmente você chegou a um ponto em que ela sabia tudo sobre você: o que você fazia a cada minuto, o que ia dizer, como ia reagir. Isso dá segurança, mas também apaga a curiosidade.</p>
<p>O Mistério Irresistível não é mentir nem fazer joguinho de ignorar. É simplesmente ter uma vida com coisas suas e não contar tudo de uma vez.</p>
<h3>Como aplicar</h3>
<ul>
<li>Não responda cada mensagem em segundos se estiver ocupado. Você tem uma vida.</li>
<li>Quando ela perguntar o que você fez, conte algo interessante, sem dar todos os detalhes.</li>
<li>Encerre as conversas num bom momento, antes que o assunto morra.</li>
<li>Tenha seus próprios planos. Se ela sugerir se verem, tudo bem dizer "essa semana não consigo, pode ser na próxima?" se for verdade.</li>
</ul>
<div class="tip">⚠️ Nunca use o mistério pra castigar ou manipular ela. Se ela te mandar algo importante, responda.</div>
` }
  ]
},
{
  id: "m8", product: "core", icon: "💬", title: "Mensagens que Reconectam",
  desc: "Como despertar as boas lembranças de forma natural, sem pressionar.",
  lessons: [
  { id: "m8l1", title: "O poder das lembranças em comum", min: 5, body: `
<p>Vocês têm uma história: viagens, piadas internas, músicas, lugares. Essas lembranças são a ponte mais forte entre vocês, porque vêm junto com emoções positivas.</p>
<h3>Como usar bem</h3>
<ul>
<li>Mencione a lembrança de forma leve, com humor, sem dramatizar.</li>
<li>Não transforme em "lembra como a gente era feliz? por que a gente estragou tudo?".</li>
<li>Uma lembrança por conversa é suficiente.</li>
</ul>
<h3>Exemplos</h3>
<div class="msg">"Acabou de tocar 'a nossa' música no mercado kkkk não sabia se ria ou se saía correndo 😂"</div>
<div class="msg">"Hoje tentei fazer aquele seu macarrão e ficou horrível. Com certeza o segredo era você."</div>
<div class="msg">"Vi um cachorro igualzinho ao Toby no parque, quase gritei o nome dele kkkk"</div>
<div class="tip">💡 Na seção <b>Mensagens</b> você encontra mais modelos organizados por situação.</div>
` }
  ]
},
{
  id: "m9", product: "core", icon: "☕", title: "Frases para o Reencontro",
  desc: "Como propor um encontro e o que dizer (e o que não dizer) quando estiverem frente a frente.",
  lessons: [
  { id: "m9l1", title: "Como propor um encontro", min: 5, body: `
<p>Só proponha se verem quando vocês já tiverem tido várias conversas agradáveis e ela responder com interesse (faz perguntas, puxa assunto, usa emoji ou humor).</p>
<h3>Como propor</h3>
<ul>
<li>Algo leve e rápido: um café, uma volta, devolver alguma coisa.</li>
<li>Sem rótulos: não é "pra conversar sobre nós".</li>
<li>Com uma saída fácil pra ela.</li>
</ul>
<div class="msg">"Lembrei daquele café que você amava. Bora tomar um essa semana? Sem compromisso 😊"</div>
<div class="msg">"Seu livro ainda tá aqui comigo. Quer que eu te devolva pessoalmente e a gente aproveita pra tomar alguma coisa?"</div>
<p>Se ela disser que não ou que não pode: "Tranquilo! Fica pra outro dia 😊" e siga sua vida. Não insista.</p>
` },
  { id: "m9l2", title: "Durante o encontro", min: 6, body: `
<h3>Faça assim</h3>
<ul>
<li><b>Chegue tranquilo e no horário.</b> Capriche no visual.</li>
<li><b>Primeiros minutos leves:</b> pergunte da vida dela, deem risada juntos.</li>
<li><b>Escute mais do que fala.</b></li>
<li><b>Compartilhe seus avanços</b> (sem se exibir): o que você está fazendo, o que aprendeu.</li>
<li><b>Encerre você o encontro</b> num momento bom: "Tenho que ir, mas adorei te ver".</li>
</ul>
<h3>Frases que funcionam</h3>
<div class="msg">"Você tá ótima. Fico feliz de ver que você está bem."</div>
<div class="msg">"Nesses meses eu aprendi muito sobre mim. Tem coisas que eu faria bem diferente."</div>
<div class="msg">"Gostei muito de te ver. Tomara que a gente repita."</div>
<h3>Evite</h3>
<ul class="no">
<li>Falar do término no primeiro encontro (a não ser que ela puxe o assunto).</li>
<li>Pedir pra voltar.</li>
<li>Perguntar se ela está com alguém.</li>
<li>Beber demais.</li>
</ul>
<div class="tip">💡 Se ela quiser falar do relacionamento, escute sem se defender. Você pode usar a estrutura da Desculpa Invisível.</div>
` }
  ]
},
{
  id: "m10", product: "core", icon: "🕊️", title: "Se Ela Disser Não",
  desc: "Como aceitar a decisão dela com dignidade e seguir em frente mais forte.",
  lessons: [
  { id: "m10l1", title: "Aceitar um não sem se perder", min: 6, body: `
<p>Você fez tudo certo e ela diz que não quer voltar. Dói, e tudo bem doer. Mas não deixe ninguém te convencer de que você deve "insistir até ela dizer sim". Não é não.</p>
<h3>Como responder</h3>
<div class="msg">"Eu entendo e respeito. Obrigado por ser sincera. Te desejo tudo de bom, de verdade."</div>
<p>E depois, de verdade, dê espaço. Por incrível que pareça, essa resposta madura é a que deixa a melhor impressão, e a porta aberta caso um dia ela mude de ideia. Mas não faça por isso: faça porque é o certo.</p>
<h3>O que vem agora</h3>
<ul>
<li>Continue com seu plano de Vida Própria: tudo o que você construiu é seu.</li>
<li>Converse com amigos ou com a família. Não carregue isso sozinho.</li>
<li>Se a tristeza não diminuir depois de algumas semanas ou atrapalhar seu dia a dia, procure um psicólogo. Pedir ajuda é coisa de quem tem coragem.</li>
</ul>
<div class="tip">💛 Este protocolo não fracassa se ela não voltar. Fracassa se você terminar do mesmo jeito que começou. E você não vai terminar igual.</div>
` }
  ]
}
);

/* ---------- ROTA DE 15 DIAS ---------- */
CONTENT.route = [
 { day: 1, title: "Estanque o sangramento", tasks: ["Leia 'O que você NÃO vai fazer a partir de hoje'", "Silencie as redes dela e arquive a conversa", "Escreva no Diário como você está se sentindo hoje"] },
 { day: 2, title: "Entenda o que aconteceu", tasks: ["Leia 'O apagão emocional'", "Faça o exercício das 3 situações que desgastaram o relacionamento", "Respiração 4-6 por 5 minutos"] },
 { day: 3, title: "Seu objetivo real", tasks: ["Leia 'Seu verdadeiro objetivo'", "Complete: 'Daqui a 15 dias, quero ser um homem que…'", "Saia pra caminhar 30 minutos sem o celular"] },
 { day: 4, title: "Corpo em movimento", tasks: ["Treine ou caminhe 30 minutos", "Durma pelo menos 7 horas", "Respiração 4-6"] },
 { day: 5, title: "Construa sua vida própria", tasks: ["Leia 'Vida Própria: a mudança que ela percebe'", "Escreva suas 4 ações (corpo, pessoas, propósito, prazer)", "Faça a primeira ação hoje"] },
 { day: 6, title: "Volte pra sua turma", tasks: ["Ligue ou visite um amigo ou parente", "Não fale dela por mais de 10 minutos", "Respiração 4-6"] },
 { day: 7, title: "Revisão da semana", tasks: ["Releia seu Diário da semana", "Anote 3 coisas em que você já melhorou", "Dê a si mesmo uma pequena recompensa"] },
 { day: 8, title: "Responsabilidade", tasks: ["Leia 'A Desculpa Invisível'", "Escreva sua desculpa no Diário (ainda não mande)", "Treine ou caminhe 30 minutos"] },
 { day: 9, title: "Calma e presença", tasks: ["Leia 'Técnica do Magnetismo'", "Pratique a regra dos 10 minutos hoje", "Faça algo só porque te faz bem"] },
 { day: 10, title: "Prepare o primeiro contato", tasks: ["Leia 'Quando mandar a primeira mensagem' e 'A estrutura da Mensagem Restauradora'", "Escreva 3 opções de mensagem no Diário", "Confira se nenhuma tem alguma das 6 Palavras Proibidas"] },
 { day: 11, title: "A Mensagem Restauradora", tasks: ["Se você se sentir estável, mande sua Mensagem Restauradora", "Depois de mandar, saia pra fazer alguma coisa (não fique olhando o celular)", "Escreva no Diário como você se sentiu"] },
 { day: 12, title: "Lide com a resposta", tasks: ["Leia 'Como manter uma conversa que aproxima vocês'", "Se ela respondeu: converse de forma leve e encerre você primeiro", "Se não respondeu: siga com sua Vida Própria, sem insistir"] },
 { day: 13, title: "Reconectar", tasks: ["Leia 'Mensagens que Reconectam'", "Se houver conversa: use uma lembrança em comum com humor", "Respiração 4-6"] },
 { day: 14, title: "A desculpa (se fizer sentido)", tasks: ["Releia sua Desculpa Invisível", "Se a conversa permitir, mande uma única vez", "Leia 'As 6 Palavras Proibidas' de novo"] },
 { day: 15, title: "O próximo passo", tasks: ["Leia 'Frases para o Reencontro'", "Se houver interesse da parte dela, proponha um café sem pressão", "Releia o que você escreveu no Dia 3: você já é esse homem?"] }
];
