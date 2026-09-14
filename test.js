'use strict';
const assert = require('node:assert/strict');
const {outcome, chooseMove} = require('./script.js');
assert.equal(outcome(['X','X','X','','O','','O','','']).winner, 'X');
assert.equal(outcome(['X','O','X','X','O','O','O','X','X']).winner, 'draw');
assert.equal(outcome(Array(9).fill('')), null);
assert.equal(chooseMove(['O','O','','X','X','','X','','']), 2);
assert.equal(chooseMove(['X','X','','','O','','','','']), 2);
let endings = 0;
function explore(board) {
  const result = outcome(board);
  if (result) { assert.notEqual(result.winner, 'X'); endings++; return; }
  for (let i=0;i<9;i++) {
    if (board[i]) continue;
    const next = [...board]; next[i] = 'X';
    const afterHuman = outcome(next);
    if (afterHuman) { assert.notEqual(afterHuman.winner, 'X'); endings++; continue; }
    const original = [...next];
    const move = chooseMove(next);
    assert.deepEqual(next, original, 'AI must not mutate the board');
    assert.equal(next[move], ''); next[move] = 'O'; explore(next);
  }
}
explore(Array(9).fill(''));
console.log(`Passed rules and AI tests: ${endings} possible game endings, zero human wins against hard AI.`);
