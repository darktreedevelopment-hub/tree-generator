// Локальный запуск: node serve.js, затем http://localhost:8765
const fs = require('fs'), path = require('path');
require('http').createServer((req, res) => {
  if (req.url.split('?')[0] !== '/') { res.statusCode = 404; return res.end(); }
  res.setHeader('content-type', 'text/html; charset=utf-8');
  res.end(fs.readFileSync(path.join(__dirname, 'index.html')));
}).listen(8765, '127.0.0.1', () => console.log('http://localhost:8765'));
