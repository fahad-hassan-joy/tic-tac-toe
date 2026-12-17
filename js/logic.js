// Shared by the browser and server.js
(function (root) {
  const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function result(b) {
    const line = LINES.find(([a,c,d]) => b[a] && b[a] === b[c] && b[a] === b[d]);
    if (line) return { winner: b[line[0]], line };
    return b.includes('') ? null : { winner: 'TIE', line: null };
  }
  const empty = b => b.flatMap((v, i) => v ? [] : [i]);
  const other = p => p === 'X' ? 'O' : 'X';
  function minimax(b, turn, me, depth) {
    const r = result(b);
    if (r) return r.winner === 'TIE' ? 0 : r.winner === me ? 10 - depth : depth - 10;
    const s = empty(b).map(i => { b[i] = turn; const v = minimax(b, other(turn), me, depth + 1); b[i] = ''; return v; });
    return turn === me ? Math.max(...s) : Math.min(...s);
  }
  function aiMove(board, me, level) {
    const cells = empty(board);
    const smart = { easy: 0.2, medium: 0.7, hard: 1 }[level];
    if (Math.random() > smart) return cells[Math.floor(Math.random() * cells.length)];
    const b = [...board];
    let best = -Infinity, picks = [];
    for (const i of cells) {
      b[i] = me; const v = minimax(b, other(me), me, 1); b[i] = '';
      if (v > best) { best = v; picks = [i]; } else if (v === best) picks.push(i);
    }
    return picks[Math.floor(Math.random() * picks.length)];
  }
  function newGame(starter = 'X') {
    return { board: Array(9).fill(''), turn: starter, starter, result: null, score: { X: 0, O: 0, TIE: 0 } };
  }
  function play(g, i) {
    if (g.result || g.board[i] !== '') return false;
    g.board[i] = g.turn;
    g.result = result(g.board);
    if (g.result) g.score[g.result.winner]++; else g.turn = other(g.turn);
    return true;
  }
  function nextRound(g) {
    g.starter = other(g.starter);
    Object.assign(g, { board: Array(9).fill(''), turn: g.starter, result: null });
  }
  const api = { aiMove, newGame, play, nextRound };
  if (typeof module !== 'undefined') module.exports = api; else root.Logic = api;
})(this);
