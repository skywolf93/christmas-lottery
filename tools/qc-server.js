/* Tiny static server for QC screenshots (localhost only). */
const http = require('http');
const fs = require('fs');
const path = require('path');
const rendererRoot = path.join(__dirname, '..', 'renderer');
const qcRoot = path.join(__dirname, '..', 'qc');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png'
};
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://127.0.0.1');
  if (u.pathname === '/slow') {
    const ms = Math.min(20000, parseInt(u.searchParams.get('ms') || '1000', 10));
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'image/svg+xml' });
      res.end('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>');
    }, ms);
    return;
  }
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  let root = rendererRoot;
  if (p.startsWith('/qc/')) { root = qcRoot; p = p.slice(3); }
  const file = path.join(root, p);
  if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(8765, '127.0.0.1', () => console.log('qc server listening on 127.0.0.1:8765'));
