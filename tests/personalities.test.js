import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../js/engine.js';
import { computerPicks, computerCard } from '../js/strategy.js';

test('the chosen human and alternate determine the fixed table', () => {
  const names = (settings) => new Game(settings).players.map((p) => p.name);
  assert.deepEqual(names({}), ['D', 'E', 'L', 'F', 'M']);
  assert.deepEqual(names({ playAs: 'E', alternate: 'L' }), ['E', 'F', 'M', 'A', 'D']);
  assert.deepEqual(names({ playAs: 'M', alternate: 'M' }), ['M', 'D', 'E', 'L', 'F']);
  assert.equal(new Game({ playAs: 'E' }).players.find((p) => p.human).name, 'E');
  assert.equal(new Game({ playAs: 'F', numPlayers: 3 }).players.length, 3);
});

test('D doubles the usual pick probability; F ignores hand strength', () => {
  const g = new Game({ playAs: 'E', personalities: true });
  g.newHand();
  const d = g.players.findIndex((p) => p.name === 'D');
  const f = g.players.findIndex((p) => p.name === 'F');
  g.hands[d] = ['QD', 'JD', 'AD', 'TD', '7H', '9S']; // strength 8 vs threshold 8.1
  assert.equal(computerPicks(g, d, () => 0.75), true);
  assert.equal(computerPicks(g, d, () => 0.9), false);
  assert.equal(computerPicks(g, f, () => 0.49), true);
  assert.equal(computerPicks(g, f, () => 0.5), false);
  g.settings.personalities = false;
  assert.equal(computerPicks(g, d, () => 0), false);
  assert.equal(computerPicks(g, d, () => 0.75), true);
});

test('M triples the pass probability when holding a mower hand', () => {
  const g = new Game({ personalities: true });
  g.newHand();
  const m = g.players.findIndex((p) => p.name === 'M');
  g.hands[m] = ['QD', 'JD', 'AD', 'JH', '7H', '9S']; // strength 8.6, adjusted pass chance .25
  assert.equal(computerPicks(g, m, () => 0.2), false);
  assert.equal(computerPicks(g, m, () => 0.3), true);
});

test('E can throw a valuable trick half the time without breaking play rules', () => {
  const g = new Game({ numPlayers: 3, personalities: true });
  g.newHand();
  g.picker = 0;
  g.turn = 1;
  g.phase = 'playing';
  g.hands[1] = ['QC', '7D'];
  g.trick = { plays: [{ seat: 2, card: 'AD' }, { seat: 0, card: 'QD' }] };
  assert.equal(computerCard(g, 1, () => 0.49), '7D');
  assert.equal(computerCard(g, 1, () => 0.5), 'QC');
  g.settings.personalities = false;
  assert.equal(computerCard(g, 1, () => 0), 'QC');
});
