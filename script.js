'use strict';

// Pure game rules also exported for optional Node.js verification.
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function outcome(board) {
  for (const line of LINES) {
    if (board[line[0]] && line.every(i => board[i] === board[line[0]])) return {winner: board[line[0]], line};
  }
  return board.every(Boolean) ? {winner: 'draw', line: []} : null;
}
function minimax(board, turn, depth = 0) {
  const result = outcome(board);
  if (result) return result.winner === 'O' ? 10 - depth : result.winner === 'X' ? depth - 10 : 0;
  const scores = [];
  board.forEach((value, i) => {
    if (!value) {
      board[i] = turn;
      scores.push(minimax(board, turn === 'O' ? 'X' : 'O', depth + 1));
      board[i] = '';
    }
  });
  return turn === 'O' ? Math.max(...scores) : Math.min(...scores);
}
function chooseMove(board, difficulty = 'hard') {
  const empty = board.map((v,i) => v ? -1 : i).filter(i => i !== -1);
  if (!empty.length || outcome(board)) return -1;
  if (difficulty === 'easy') return empty[Math.floor(Math.random() * empty.length)];
  let best = -Infinity, move = empty[0];
  for (const i of empty) {
    board[i] = 'O';
    const score = minimax(board, 'X');
    board[i] = '';
    if (score > best) { best = score; move = i; }
  }
  return move;
}
if (typeof module !== 'undefined') module.exports = {outcome, chooseMove};

if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id);
  let board = Array(9).fill(''), turn = 'X', mode = 'computer', timer = null, finished = false;
  let scores = {};
  const key = () => mode === 'friend' ? 'friend' : `computer-${$('difficulty').value}`;
  try { const saved = JSON.parse(localStorage.getItem('little-tictactoe-scores')); if (saved && typeof saved === 'object' && !Array.isArray(saved)) scores = saved; } catch (_) { /* Storage is optional. */ }
  function scoreSet() {
    const saved = scores[key()];
    if (!saved || !['X','O','draw'].every(k => Number.isSafeInteger(saved[k]) && saved[k] >= 0)) scores[key()] = {X:0,O:0,draw:0};
    return scores[key()];
  }
  function saveScores() { try { localStorage.setItem('little-tictactoe-scores', JSON.stringify(scores)); } catch (_) {} }
  const cells = board.map((_,i) => {
    const button = document.createElement('button');
    button.className = 'cell'; button.type = 'button';
    button.addEventListener('click', () => play(i));
    $('board').append(button); return button;
  });
  function render() {
    const result = outcome(board);
    const thinking = mode === 'computer' && turn === 'O' && !finished;
    cells.forEach((cell,i) => {
      cell.replaceChildren();
      if (board[i]) { const mark = document.createElement('span'); mark.className = `mark ${board[i].toLowerCase()}`; mark.setAttribute('aria-hidden','true'); cell.append(mark); }
      cell.setAttribute('aria-label', `Square ${i+1}, ${board[i] || 'empty'}`);
      cell.disabled = !!board[i] || finished || thinking;
      cell.classList.toggle('winner', !!result?.line.includes(i));
    });
    $('status').textContent = result ? result.winner === 'draw' ? 'A perfect standoff. Play again?' : mode === 'computer' ? result.winner === 'X' ? 'You win! Nicely played.' : 'Computer wins. Rematch?' : `Player ${result.winner} wins!` : thinking ? 'Computer is thinking…' : mode === 'computer' ? 'Your turn — place an X' : `Player ${turn} — your turn`;
    const counts = scoreSet();
    $('score-x').textContent = counts.X; $('score-o').textContent = counts.O; $('score-draw').textContent = counts.draw;
    $('x-label').textContent = mode === 'computer' ? 'YOU / X' : 'PLAYER / X';
    $('o-label').textContent = mode === 'computer' ? 'COMPUTER / O' : 'PLAYER / O';
    $('difficulty').disabled = mode === 'friend';
    ['computer','friend'].forEach(id => { $(id).classList.toggle('selected',mode === id); $(id).setAttribute('aria-pressed',String(mode === id)); });
  }
  function place(i) {
    board[i] = turn;
    const result = outcome(board);
    if (result) { finished = true; scoreSet()[result.winner]++; saveScores(); }
    else turn = turn === 'X' ? 'O' : 'X';
    render();
  }
  function play(i) {
    if (finished || board[i] || (mode === 'computer' && turn === 'O')) return;
    place(i);
    if (!finished && mode === 'computer') timer = setTimeout(() => {
      timer = null;
      const move = chooseMove(board, $('difficulty').value);
      if (move !== -1) place(move);
    }, 420);
  }
  function newRound() { clearTimeout(timer); timer = null; board = Array(9).fill(''); turn = 'X'; finished = false; render(); }
  $('new-round').addEventListener('click', newRound);
  $('reset').addEventListener('click', () => { scores[key()] = {X:0,O:0,draw:0}; saveScores(); newRound(); });
  ['computer','friend'].forEach(id => $(id).addEventListener('click', () => { mode = id; newRound(); }));
  $('difficulty').addEventListener('change',newRound);
  document.addEventListener('keydown', event => {
    if (event.target.tagName === 'SELECT' || event.ctrlKey || event.altKey || event.metaKey || event.repeat) return;
    if (/^[1-9]$/.test(event.key)) { event.preventDefault(); play(Number(event.key)-1); }
  });
  render();
}
