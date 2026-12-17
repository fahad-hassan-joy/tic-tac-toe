const $ = id => document.getElementById(id);
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let mode = 'ai', game, timer, events, me = null, soundOn = true, audio;
let pid;
try { pid = sessionStorage.pid ||= Math.random().toString(36).slice(2); }
catch { pid = Math.random().toString(36).slice(2); }

const cells = Array.from({ length: 9 }, (_, i) => {
  const c = document.createElement('button');
  c.setAttribute('aria-label', 'Cell ' + (i + 1));
  c.onclick = () => move(i);
  $('board').append(c);
  return c;
});
const mark = v => `<svg viewBox="0 0 100 100" class="${v}">` + (v === 'X'
  ? '<path pathLength="1" d="M18 18L82 82"/><path pathLength="1" d="M82 18L18 82" style="animation-delay:.2s"/>'
  : '<circle pathLength="1" cx="50" cy="50" r="34"/>') + '</svg>';

function beep(freq) {
  if (!soundOn) return;
  try {
    audio ||= new AudioContext();
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.08, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.15);
    o.connect(g).connect(audio.destination);
    o.start(); o.stop(audio.currentTime + 0.15);
  } catch {}
}

function render() {
  const { board, turn, result, score } = game;
  cells.forEach((c, i) => {
    if (c.dataset.v === board[i]) return;
    c.dataset.v = board[i];
    c.innerHTML = board[i] ? mark(board[i]) : '';
    if (board[i]) beep(board[i] === 'X' ? 520 : 390);
  });
  const names = mode === 'ai' ? { X: 'You (X)', O: 'Computer (O)' } : { X: 'Player X', O: 'Player O' };
  $('nx').textContent = names.X; $('no').textContent = names.O;
  for (const [id, n] of [['sx', score.X], ['sd', score.TIE], ['so', score.O]]) {
    const el = $(id);
    if (el.textContent !== String(n)) {
      el.textContent = n;
      el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
    }
  }
  let text = result ? (result.winner === 'TIE' ? 'Draw!' : names[result.winner] + ' wins!') : names[turn] + ' to move';
  if (mode === 'net') text += me ? ` (you are ${me})` : ' (watching)';
  $('status').textContent = text;
  const key = result?.line ? result.line.join() : '';
  if ($('strike').dataset.key !== key) {
    $('strike').dataset.key = key;
    const pt = i => [50 + (i % 3) * 100, 50 + Math.floor(i / 3) * 100];
    if (key) {
      const [x1, y1] = pt(result.line[0]), [x2, y2] = pt(result.line[2]);
      const dx = (x2 - x1) * 0.15, dy = (y2 - y1) * 0.15;
      $('strike').innerHTML = `<line pathLength="1" x1="${x1-dx}" y1="${y1-dy}" x2="${x2+dx}" y2="${y2+dy}"/>`;
      beep(780);
    } else $('strike').innerHTML = '';
  }
  if (mode !== 'net') store.set('ttt-' + mode, score);
}

const send = (path, data = {}) => fetch(path, { method: 'POST', body: JSON.stringify({ id: pid, ...data }) })
  .catch(() => $('status').textContent = 'Connection lost. Check the hotspot.');

function computer() {
  clearTimeout(timer);
  if (mode === 'ai' && !game.result && game.turn === 'O')
    timer = setTimeout(() => { Logic.play(game, Logic.aiMove(game.board, 'O', $('level').value)); render(); }, 500);
}
function move(i) {
  if (mode === 'net') { if (me === game.turn) send('move', { i }); return; }
  if (mode === 'ai' && game.turn === 'O') return;
  if (Logic.play(game, i)) { render(); computer(); }
}
function setMode(m) {
  clearTimeout(timer);
  if (events) { events.close(); events = null; }
  mode = m; me = null;
  game = Logic.newGame();
  if (m !== 'net') game.score = store.get('ttt-' + m) || game.score;
  document.querySelectorAll('#modes button').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
  $('level').hidden = m !== 'ai';
  $('share').hidden = m !== 'net';
  render();
  if (m === 'net') {
    events = new EventSource('events?id=' + pid);
    events.onmessage = e => { const d = JSON.parse(e.data); game = d.game; me = d.you; render(); };
    events.onerror = () => $('status').textContent = 'Reconnecting…';
  }
}

document.querySelectorAll('#modes button').forEach(b => b.onclick = () => setMode(b.dataset.mode));
$('next').onclick = () => {
  if (mode === 'net') return send('next');
  Logic.nextRound(game); render(); computer();
};
$('clear').onclick = () => {
  if (mode === 'net') return send('clear');
  clearTimeout(timer); game = Logic.newGame(); render();
};
$('sound').onclick = e => {
  soundOn = !soundOn;
  e.target.textContent = soundOn ? 'Sound on' : 'Sound off';
  e.target.setAttribute('aria-pressed', soundOn);
};
setMode('ai');
// Hotspot mode appears only when server.js is running
fetch('ping').then(r => r.json()).then(d => {
  document.querySelector('[data-mode=net]').hidden = false;
  $('share').textContent = 'Friend opens: ' + d.url;
}).catch(() => {});
