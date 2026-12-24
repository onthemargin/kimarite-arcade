const test = require('node:test');
const assert = require('node:assert');
const R = require('../public/rig.js');
const G = require('../public/raster.js');

const MOVE = { keys: [{ t: 0, a: { x: -16 }, b: { x: 16 } }, { t: 1, a: { x: -10 } }] };

test('a frame is a full buffer of valid palette indices', () => {
  const buf = G.frame(R.sample(MOVE, 0));
  assert.strictEqual(buf.length, R.W * R.H);
  for (const v of buf) assert.ok(v < G.PALETTE.length);
});

test('both wrestlers are drawn, each in their own belt colour, with outlines', () => {
  const buf = G.frame(R.sample(MOVE, 0));
  const has = i => buf.includes(i);
  assert.ok(has(G.INK.beltA) && has(G.INK.beltB) && has(G.INK.skinA) && has(G.INK.skinB) && has(G.INK.outline));
  const mid = R.CX;
  let leftA = 0, rightB = 0;
  for (let y = 0; y < R.H; y++) for (let x = 0; x < R.W; x++) {
    const v = buf[y * R.W + x];
    if (v === G.INK.beltA && x < mid) leftA++;
    if (v === G.INK.beltB && x > mid) rightB++;
  }
  assert.ok(leftA > 10 && rightB > 10);
});

test('drawing is deterministic and nothing is drawn below the ground line by a standing wrestler', () => {
  const a = G.frame(R.sample(MOVE, 0.3)), b = G.frame(R.sample(MOVE, 0.3));
  assert.deepStrictEqual(a, b);
  for (let y = R.GROUND + 2; y < R.H; y++) for (let x = 0; x < R.W; x++) {
    const v = a[y * R.W + x];
    assert.ok(v !== G.INK.skinA && v !== G.INK.skinB, 'skin below ground at ' + x + ',' + y);
  }
});

test('rgba expands a frame to canvas pixels', () => {
  const px = G.rgba(G.frame(R.sample(MOVE, 0)));
  assert.strictEqual(px.length, R.W * R.H * 4);
  assert.strictEqual(px[3], 255);
});
