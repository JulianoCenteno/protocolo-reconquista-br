// Captura a 1ª tela do quiz (celular) para usar nos criativos. Uso: node anuncios/capturar_quiz.js
const path=require('path');const {chromium}=require(path.join(__dirname,'..','ebooks-src','node_modules','playwright'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('https://julianocenteno.github.io/protocolo-reconquista-br/?v=cap');await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.modal,.exit,[class*=exit]').forEach(e=>e.remove())});
await p.screenshot({path:path.join(__dirname,'ilustrado','imagens','quiz_tela.png')});await b.close();console.log('ok')})();
