const test = require('node:test');
const assert = require('node:assert');
const P = require('../public/player.js');

test('a loop is: hold the start, play, hold the finish', () => {
  const o = { seconds: 2 };
  assert.deepStrictEqual(P.at(0, o), { t: 0, phase: 'ready' });
  assert.strictEqual(P.at(P.READY_MS + 1000, o).phase, 'play');
  assert.ok(Math.abs(P.at(P.READY_MS + 1000, o).t - 0.5) < 0.05);
  assert.deepStrictEqual(P.at(P.READY_MS + 2000 + 100, o), { t: 1, phase: 'done' });
  assert.strictEqual(P.at(P.total(o) + 1, o).phase, 'ready', 'loops');
});

test('time advances in arcade-style steps', () => {
  const o = { seconds: 2 };
  assert.strictEqual(P.at(P.READY_MS + 1001, o).t, P.at(P.READY_MS + 1030, o).t);
});

test('the finish is held for a short pause before the replay', () => {
  assert.ok(P.DONE_MS >= 1500 && P.DONE_MS <= 3000);
});

test('there is one playback speed and no player controls', () => {
  assert.ok(P.VIDEO_RATE > 1, 'the joined clips play quicker than real time');
  assert.strictEqual(P.videoRate, undefined);
  assert.strictEqual(P.elapsedFor, undefined);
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

// What the screen shows for a move: its cartoon, a wait while the cartoon loads, or the
// pixel animation. The pixel animation must never flash up in front of a cartoon that is
// still loading.
test('a loading cartoon shows a wait, not the pixel animation', () => {
  assert.strictEqual(P.screen({ video: true, loaded: false, failed: false }), 'wait');
  assert.strictEqual(P.screen({ video: true, loaded: true, failed: false }), 'film');
});

test('the pixel animation stands in only when there is no cartoon or it cannot play', () => {
  assert.strictEqual(P.screen({ video: true, loaded: false, failed: true }), 'pixel');
  assert.strictEqual(P.screen({ video: false, loaded: false, failed: false }), 'pixel');
});
