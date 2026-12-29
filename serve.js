// Локальный запуск: node serve.js, затем http://localhost:8765
const fs = require('fs'), path = require('path');
const types = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp' };
require('http').createServer((req, res) => {
  const url = req.url.split('?')[0], name = url === '/' ? 'index.html' : /^\/tex\/[\w-]+\.webp$/.test(url) ? url.slice(1) : null;
  const file = name && path.join(__dirname, name);
  if (!file || !fs.existsSync(file)) { res.statusCode = 404; return res.end(); }
  res.setHeader('content-type', types[path.extname(file)]);
  res.end(fs.readFileSync(file));
}).listen(8765, '127.0.0.1', () => console.log('http://localhost:8765'));
