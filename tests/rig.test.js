const test = require('node:test');
const assert = require('node:assert');
const R = require('../public/rig.js');

const near = (a, b, eps) => Math.abs(a - b) <= (eps || 1e-6);

test('the default stance stands on the ground and touches with nothing but feet', () => {
  const s = R.solve(R.merge(R.STANCE, {}));
  const low = Math.max(s.pts.ankleN[1] + R.D.shinR, s.pts.ankleF[1] + R.D.shinR, s.pts.toeN[1] + R.D.toeR, s.pts.toeF[1] + R.D.toeR);
  assert.ok(near(low, R.GROUND, 1e-6));
  assert.deepStrictEqual(R.contacts(s), []);
});

test('lift raises the whole body off the ground', () => {
  const a = R.solve(R.merge(R.STANCE, {}));
  const b = R.solve(R.merge(R.STANCE, { lift: 6 }));
  assert.ok(near(a.pts.hip[1] - b.pts.hip[1], 6));
});

test('facing left mirrors the body around the hip', () => {
  const a = R.solve(R.merge(R.STANCE, { x: 0, face: 1 }));
  const b = R.solve(R.merge(R.STANCE, { x: 0, face: -1 }));
  for (const k of Object.keys(a.pts)) {
    assert.ok(near(a.pts[k][0] - R.CX, -(b.pts[k][0] - R.CX)), k);
    assert.ok(near(a.pts[k][1], b.pts[k][1]), k);
  }
});

test('a body on its back touches the ground with more than its feet', () => {
  const s = R.solve(R.merge(R.STANCE, { rot: -90, lean: 0, legN: [0, 0], legF: [0, 0] }));
  assert.ok(R.contacts(s).length > 0);
});

test('merge carries unspecified values forward and copies arrays', () => {
  const p = R.merge(R.STANCE, { x: 12, armN: [1, 2] });
  assert.strictEqual(p.x, 12);
  assert.deepStrictEqual(p.armN, [1, 2]);
  assert.deepStrictEqual(p.legN, R.STANCE.legN);
  assert.notStrictEqual(p.legN, R.STANCE.legN);
});

const MOVE = { keys: [
  { t: 0, a: { x: -14 }, b: { x: 14 } },
  { t: 0.5, a: { x: 0, lean: 40 }, ease: 'linear' },
  { t: 1, a: { x: 20 }, b: { x: 60, face: 1 }, front: 'b', ease: 'linear' },
] };

test('sample returns the key poses at key times', () => {
  assert.strictEqual(R.sample(MOVE, 0).a.x, -14);
  assert.strictEqual(R.sample(MOVE, 0.5).a.x, 0);
  assert.strictEqual(R.sample(MOVE, 0.5).b.x, 14, 'b carried forward');
  assert.strictEqual(R.sample(MOVE, 1).b.x, 60);
  assert.strictEqual(R.sample(MOVE, 1).a.lean, 40, 'lean carried forward');
});

test('sample interpolates between keys and clamps outside 0..1', () => {
  assert.ok(near(R.sample(MOVE, 0.75).a.x, 10));
  assert.strictEqual(R.sample(MOVE, -1).a.x, -14);
  assert.strictEqual(R.sample(MOVE, 2).a.x, 20);
});

test('b faces left by default; facing and draw order switch at the key, not gradually', () => {
  assert.strictEqual(R.sample(MOVE, 0).b.face, -1);
  assert.strictEqual(R.sample(MOVE, 0.9).b.face, -1);
  assert.strictEqual(R.sample(MOVE, 1).b.face, 1);
  assert.strictEqual(R.sample(MOVE, 0.9).front, 'a');
  assert.strictEqual(R.sample(MOVE, 1).front, 'b');
});
