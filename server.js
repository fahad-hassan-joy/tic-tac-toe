const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const Logic = require('./js/logic');

const PORT = process.env.PORT || 3000;
const FILES = { '/': 'index.html', '/index.html': 'index.html', '/style.css': 'style.css', '/js/logic.js': 'js/logic.js', '/js/app.js': 'js/app.js' };
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const game = Logic.newGame();
const seats = { X: null, O: null };
const clients = new Map(); // response -> player id

const lanUrl = () => {
  const n = Object.values(os.networkInterfaces()).flat().find(a => a && a.family === 'IPv4' && !a.internal);
  return `http://${n ? n.address : 'localhost'}:${PORT}`;
};
const seatOf = id => Object.keys(seats).find(k => seats[k] === id) || null;
const broadcast = () => clients.forEach((id, res) => res.write(`data: ${JSON.stringify({ game, you: seatOf(id) })}\n\n`));

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/ping') return res.end(JSON.stringify({ url: lanUrl() }));
  if (url.pathname === '/events') {
    const id = url.searchParams.get('id');
    const free = Object.keys(seats).find(k => !seats[k]);
    if (!seatOf(id) && free) seats[free] = id;
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
    clients.set(res, id);
    broadcast();
    req.on('close', () => {
      clients.delete(res);
      // Keep the seat for 15s so a page refresh does not lose it
      setTimeout(() => {
        const seat = seatOf(id);
        if (seat && ![...clients.values()].includes(id)) { seats[seat] = null; }
      }, 15000);
    });
    return;
  }
  if (req.method === 'POST') {
    let body = '';
    req.on('data', d => { body += d; if (body.length > 1000) req.destroy(); });
    req.on('end', () => {
      let data;
      try { data = JSON.parse(body) || {}; } catch { res.statusCode = 400; return res.end(); }
      const seat = seatOf(data.id);
      if (seat) {
        if (url.pathname === '/move' && seat === game.turn && Number.isInteger(data.i)) Logic.play(game, data.i);
        if (url.pathname === '/next') Logic.nextRound(game);
        if (url.pathname === '/clear') Object.assign(game, Logic.newGame());
        broadcast();
      }
      res.end();
    });
    return;
  }
  const file = FILES[url.pathname];
  if (!file) { res.statusCode = 404; return res.end('Not found'); }
  res.setHeader('Content-Type', TYPES[path.extname(file)] + '; charset=utf-8');
  fs.createReadStream(path.join(__dirname, file)).pipe(res);
}).listen(PORT, '0.0.0.0', () => console.log(`This device: http://localhost:${PORT}\nFriends:     ${lanUrl()}`));
