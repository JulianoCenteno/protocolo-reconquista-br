const { lines: L } = require('../load.js');
const errs = [
  ['Quebrar o silêncio antes da hora', 'Por ansiedade, você manda mensagem no terceiro dia e o processo inteiro recomeça. O silêncio inicial não é um castigo: é o tempo que ela precisa para deixar de associar você à dor do fim.', 'Siga a Rota de 15 Dias à risca. Quando sentir o impulso, use o botão 🆘 do app.'],
  ['Falar do relacionamento cedo demais', 'As primeiras conversas têm um único objetivo: que volte a ser gostoso falar com você. Se no segundo papo você já está falando de "nós dois", ela se fecha.', 'Fale dela, da sua vida, de coisas leves. O relacionamento só entra em pauta quando ela trouxer o assunto ou quando vocês já tiverem se visto algumas vezes.'],
  ['Pedir desculpas mil vezes', 'Um pedido de desculpas sincero vale mais que cem repetidos. Pedir desculpas de novo e de novo obriga ela a te consolar e te mostra fraco.', 'Use a Desculpa Invisível do módulo 3: uma vez, bem feita, e depois prove com atitudes.'],
  ['Prometer mudanças que você não fez', 'Ela já ouviu promessas. "Eu vou mudar" não convence ninguém. O que convence são mudanças que ela consegue ver sem você anunciar.', 'Não prometa. Mude. Deixe que ela perceba sozinha.'],
  ['Fingir que está perfeito', 'Encher as redes de festas e viagens para "causar ciúme" dá para perceber, e transmite justamente o contrário: que você está de olho nela.', 'Viva uma vida própria de verdade. Poste pouco e só quando fizer sentido para você.'],
  ['Usar terceiros', 'Amigos e família no meio geram pressão, fofoca e a sensação de que ela está sendo cercada.', 'O que você tiver para dizer, diga você mesmo, no momento certo. E se não for o momento, não diga.'],
  ['Falar mal dela', 'Desabafar com os amigos é normal. Falar mal dela para conhecidos em comum sempre chega aos ouvidos dela, e destrói a confiança.', 'Desabafe no seu Diário ou com uma pessoa de total confiança, de fora do círculo dela.'],
  ['Querer ganhar a discussão', 'Se vocês voltarem a falar do passado, escutar é mais importante que ter razão. Ganhar a discussão é perder a reconquista.', 'Escute até o fim. Reconheça o que for justo. Não se defenda de cada ponto.'],
  ['Achar que voltaram depois de um reencontro', 'Um reencontro íntimo ou uma noite especial não significa que os problemas foram resolvidos. Muitos casais têm recaída justamente aqui.', 'Depois de um reencontro, conversem com calma sobre o que querem e como vão fazer diferente.'],
  ['Voltar sem mudar nada', 'Se vocês voltam e tudo continua igual, o término se repete, e a segunda vez costuma ser definitiva.', 'Construam combinados novos. Se você tem o Plano Anti-Recaída, ele é o manual de vocês.'],
];
module.exports = {
  slug: 'bonus-4-erros-que-matam-a-reconquista',
  tag: 'BÔNUS 4', short: 'Bônus 4', openers: false,
  title: 'Erros que Matam a Reconquista',
  tagline: 'Os 10 erros mais comuns que parecem inofensivos mas destroem qualquer chance, e o que fazer no lugar.',
  intro: `
<p>A maioria das reconquistas não fracassa por falta de amor. Fracassa por erros repetidos, quase sempre cometidos por ansiedade, com a melhor das intenções.</p>
<p>Neste bônus você vai ver os 10 erros mais comuns. Para cada um: <b>o que é, por que destrói a chance e o que fazer no lugar</b>.</p>
<div class="ex">✍️ Enquanto lê, marque com honestidade os erros que você já cometeu. Não é para se culpar: é para não repetir.</div>`,
  chapters: [
    { title: 'Os erros do começo', body: errs.slice(0, 4).map((e, i) => `<div class="box"><b class="t">Erro ${i + 1}: ${e[0]}</b><p style="margin-top:1mm">${e[1]}</p><p><b style="color:#15803d">No lugar:</b> ${e[2]}</p><p style="font-size:8.5pt;color:#78716c">☐ Já cometi &nbsp;&nbsp; ☐ Não cometi</p></div>`).join('') },
    { title: 'Os erros do meio', body: errs.slice(4, 8).map((e, i) => `<div class="box"><b class="t">Erro ${i + 5}: ${e[0]}</b><p style="margin-top:1mm">${e[1]}</p><p><b style="color:#15803d">No lugar:</b> ${e[2]}</p><p style="font-size:8.5pt;color:#78716c">☐ Já cometi &nbsp;&nbsp; ☐ Não cometi</p></div>`).join('') },
    { title: 'Os erros do final', body: errs.slice(8).map((e, i) => `<div class="box"><b class="t">Erro ${i + 9}: ${e[0]}</b><p style="margin-top:1mm">${e[1]}</p><p><b style="color:#15803d">No lugar:</b> ${e[2]}</p><p style="font-size:8.5pt;color:#78716c">☐ Já cometi &nbsp;&nbsp; ☐ Não cometi</p></div>`).join('') + `
<div class="tip">💡 Os erros do final são os mais perigosos, porque acontecem quando tudo parece estar dando certo.</div>` },
    { title: 'Já cometi erros. E agora?', body: `
<p>Quase todo homem que chega ao Protocolo já cometeu vários desses erros. Isso não significa que está tudo perdido. Significa que é preciso <b>parar de cometê-los hoje</b>.</p>
<h3>Plano de reparação</h3>
<ol>
<li><b>Pare.</b> Pare de fazer o que estava fazendo. Chega de mensagens, de terceiros, de indiretas.</li>
<li><b>Não explique.</b> Não mande mensagem justificando seus erros. Isso abre outra discussão.</li>
<li><b>Silêncio.</b> Comece (ou recomece) a Rota de 15 Dias a partir do dia 1.</li>
<li><b>Prove com o tempo.</b> Semanas de calma e respeito reparam mais que qualquer palavra.</li>
</ol>
<div class="quote">"Você não pode apagar o que fez. Mas pode fazer com que isso deixe de ser a última lembrança que ela tem de você."</div>` },
    { title: 'Meu compromisso', body: `
<p>Escolha os 3 erros que você tem mais dificuldade de evitar e escreva o que vai fazer quando sentir a tentação.</p>
<div class="box"><b class="t">Erro 1</b>Quando sentir a tentação, eu vou:${L(2)}</div>
<div class="box"><b class="t">Erro 2</b>Quando sentir a tentação, eu vou:${L(2)}</div>
<div class="box"><b class="t">Erro 3</b>Quando sentir a tentação, eu vou:${L(2)}</div>
<p style="margin-top:6mm">Assinatura: ______________________ &nbsp; Data: ___/___/______</p>` },
  ],
  outroTitle: 'Menos erros, mais chances',
  outro: 'Cada erro que você evita é uma porta que continua aberta. Volte a esta lista sempre que estiver em dúvida.'
};
