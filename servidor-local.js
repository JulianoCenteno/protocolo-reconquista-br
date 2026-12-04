// Servidor local para testar o site (com suporte a Range, igual ao GitHub Pages, para o vídeo poder avançar/retomar).
// Uso: node servidor-local.js [porta]   → http://localhost:8771
const http = require('http'), fs = require('fs'), path = require('path');
const RAIZ = __dirname, PORTA = +process.argv[2] || 8771;
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.mp3': 'audio/mpeg' };
http.createServer((q, r) => {
  let f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(RAIZ)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end('404'); }
  const tam = fs.statSync(f).size, tipo = TIPOS[path.extname(f).toLowerCase()] || 'application/octet-stream';
  const m = /bytes=(\d*)-(\d*)/.exec(q.headers.range || '');
  if (m) {
    const ini = m[1] ? +m[1] : tam - +m[2], fim = m[1] && m[2] ? Math.min(+m[2], tam - 1) : tam - 1;
    r.writeHead(206, { 'Content-Type': tipo, 'Content-Range': `bytes ${ini}-${fim}/${tam}`, 'Accept-Ranges': 'bytes', 'Content-Length': fim - ini + 1 });
    return fs.createReadStream(f, { start: ini, end: fim }).pipe(r);
  }
  r.writeHead(200, { 'Content-Type': tipo, 'Content-Length': tam, 'Accept-Ranges': 'bytes' });
  fs.createReadStream(f).pipe(r);
}).listen(PORTA, () => console.log('http://localhost:' + PORTA));
