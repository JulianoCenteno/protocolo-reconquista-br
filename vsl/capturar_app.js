// Captura telas do app (versão BR) num celular simulado, para usar na VSL.
// Uso: node vsl/capturar_app.js   (na raiz do projeto; usa o playwright de ebooks-src)
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require(path.join(__dirname, '..', 'ebooks-src', 'node_modules', 'playwright'));
const RAIZ = path.join(__dirname, '..'), SAIDA = path.join(__dirname, 'app_telas');
fs.mkdirSync(SAIDA, { recursive: true });
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.css': 'text/css', '.pdf': 'application/pdf' };
const srv = http.createServer((q, r) => {
  let f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(8765);

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block', locale: 'pt-BR' });
  const p = await ctx.newPage();
  const foto = async (nome, cheia = false) => { await p.waitForTimeout(700); await p.screenshot({ path: path.join(SAIDA, nome + '.png'), fullPage: cheia }); console.log('OK', nome); };
  await p.goto('http://localhost:8765/app/');
  await p.fill('#nm', 'Rafael'); await p.fill('#cd', 'RECONQUISTA'); await foto('01_login');
  await p.click('text=Entrar no protocolo'); await p.waitForTimeout(2500);
  // progresso de exemplo: dia 1 completo e 2 tarefas do dia 2, primeira lição feita
  await p.evaluate(() => { CONTENT.route[0].tasks.forEach((_, j) => S.tasks['0-' + j] = true); S.tasks['1-0'] = true; S.tasks['1-1'] = true; const l = CONTENT.modules.find(m => m.product === 'core').lessons[0]; S.done[l.id] = true; save(); go('home'); });
  await foto('02_inicio');
  await p.evaluate(() => go('route', { open: 1 })); await foto('03_rota15', true);
  await p.evaluate(() => go('mods')); await foto('04_modulos', true);
  await p.evaluate(() => { const m = CONTENT.modules.find(x => x.id === 'm2'); go('les', { m: 'm2', l: m.lessons[0].id }); }); await foto('05_mensagem_restauradora', true);
  await p.evaluate(() => go('msgs')); await foto('06_mensagens', true);
  await p.evaluate(() => { go('home'); SOS.open(); }); await foto('07_sos');
  await p.evaluate(() => { SOS.close(); go('books'); }); await foto('08_ebooks', true);
  await b.close(); srv.close();
})().catch(e => { console.error(e); srv.close(); process.exit(1); });
