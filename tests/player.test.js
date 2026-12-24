const test = require('node:test');
const assert = require('node:assert');
const P = require('../public/player.js');

test('a loop is: hold the start, play, hold the finish', () => {
  const o = { seconds: 2, speed: 1 };
  assert.deepStrictEqual(P.at(0, o), { t: 0, phase: 'ready' });
  assert.strictEqual(P.at(P.READY_MS + 1000, o).phase, 'play');
  assert.ok(Math.abs(P.at(P.READY_MS + 1000, o).t - 0.5) < 0.05);
  assert.deepStrictEqual(P.at(P.READY_MS + 2000 + 100, o), { t: 1, phase: 'done' });
  assert.strictEqual(P.at(P.total(o) + 1, o).phase, 'ready', 'loops');
});

test('slow motion stretches only the move, not the holds', () => {
  const fast = { seconds: 2, speed: 1 }, slow = { seconds: 2, speed: 0.25 };
  assert.strictEqual(P.total(slow) - P.total(fast), 6000);
  assert.ok(Math.abs(P.at(P.READY_MS + 4000, slow).t - 0.5) < 0.05);
});

test('time advances in arcade-style steps', () => {
  const o = { seconds: 2, speed: 1 };
  assert.strictEqual(P.at(P.READY_MS + 1001, o).t, P.at(P.READY_MS + 1030, o).t);
});

test('elapsed time for a scrub position round-trips', () => {
  const o = { seconds: 3, speed: 0.25 };
  assert.ok(Math.abs(P.at(P.elapsedFor(0.4, o), o).t - 0.4) < 0.02);
});

// A cartoon video is several clips joined end to end; each clip covers a stretch of the move.
const V = { at: [0, 0.5, 1], t: [0, 0.8, 1] };

test('video position maps to move position through the clip joins', () => {
  assert.strictEqual(P.moveT(0, V), 0);
  assert.ok(Math.abs(P.moveT(0.25, V) - 0.4) < 1e-9);
  assert.ok(Math.abs(P.moveT(0.5, V) - 0.8) < 1e-9);
  assert.ok(Math.abs(P.moveT(0.75, V) - 0.9) < 1e-9);
  assert.strictEqual(P.moveT(1, V), 1);
  assert.strictEqual(P.moveT(-1, V), 0);
  assert.strictEqual(P.moveT(2, V), 1);
});

test('fast and slow playback rates for video', () => {
  assert.ok(P.videoRate(1) > 1, 'fast plays the joined clips quicker than real time');
  assert.ok(P.videoRate(0.25) < 1 && P.videoRate(0.25) >= 0.25, 'slow motion is slower than real time');
});
