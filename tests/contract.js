// What every move file must satisfy. Used by moves.test.js for each file in public/moves/.
const assert = require('node:assert');
const R = require('../public/rig.js');
const C = require('../public/catalog.js');

const FEET = ['ankleN', 'ankleF'];
const outside = s => FEET.filter(k => Math.abs(s.pts[k][0] - R.CX) > R.RING).length;

module.exports = function check(move) {
  const entry = C.MOVES.find(m => m.id === move.id);
  assert.ok(entry, move.id + ' is not in the catalog');
  assert.ok(['out', 'down'].includes(move.result), 'result is out or down');
  assert.ok(move.seconds >= 1.5 && move.seconds <= 6, 'seconds between 1.5 and 6');
  assert.ok(typeof move.what === 'string' && move.what.length >= 30 && move.what.length <= 160, 'what: one plain sentence, 30-160 chars');
  assert.ok(typeof move.watch === 'string' && move.watch.length >= 15 && move.watch.length <= 120, 'watch: what to look for, 15-120 chars');

  const keys = move.keys;
  assert.ok(Array.isArray(keys) && keys.length >= 4, 'at least 4 keys');
  assert.strictEqual(keys[0].t, 0);
  assert.strictEqual(keys[keys.length - 1].t, 1);
  for (let i = 1; i < keys.length; i++) assert.ok(keys[i].t > keys[i - 1].t, 'key times ascend');

  assert.ok(Array.isArray(move.cues) && move.cues.length >= 2 && move.cues.length <= 5, '2-5 cues');
  for (let i = 0; i < move.cues.length; i++) {
    const c = move.cues[i];
    assert.ok(c.t >= 0 && c.t <= 1 && c.text.length >= 8 && c.text.length <= 60, 'cue ' + i);
    if (i) assert.ok(c.t > move.cues[i - 1].t, 'cue times ascend');
  }

  // Optional cartoon video: clips joined end to end, each covering a stretch of the move.
  if (move.video) {
    const v = move.video;
    assert.ok(Array.isArray(v.at) && Array.isArray(v.t) && v.at.length === v.t.length && v.at.length >= 2, 'video.at and video.t are equal-length lists');
    for (const list of [v.at, v.t]) {
      assert.strictEqual(list[0], 0); assert.strictEqual(list[list.length - 1], 1);
      for (let i = 1; i < list.length; i++) assert.ok(list[i] > list[i - 1], 'video marks ascend');
    }
  }

  // Start: both on their feet, inside the ring, facing each other, a (the winner) on the left.
  const s0 = R.sample(move, 0), a0 = R.solve(s0.a), b0 = R.solve(s0.b);
  assert.deepStrictEqual(R.contacts(a0).concat(R.contacts(b0)), [], 'nobody is down at the start');
  assert.strictEqual(outside(a0) + outside(b0), 0, 'both start inside the ring');
  assert.ok(s0.a.x < s0.b.x && s0.a.face === 1 && s0.b.face === -1, 'a starts on the left facing right, b on the right facing left');

  // Every frame: bodies stay on screen, and the winner has not lost first.
  let lostAt = null;
  for (let i = 0; i <= 120; i++) {
    const t = i / 120, s = R.sample(move, t), a = R.solve(s.a), b = R.solve(s.b);
    for (const [who, sv] of [['a', a], ['b', b]]) for (const [k, p] of Object.entries(sv.pts)) {
      assert.ok(p[0] >= 2 && p[0] <= R.W - 2 && p[1] >= 14, who + '.' + k + ' leaves the screen at t=' + t.toFixed(2));
    }
    const bLost = R.contacts(b).length > 0 || outside(b) > 0;
    if (bLost && lostAt === null) lostAt = t;
    if (lostAt === null) assert.ok(R.contacts(a).length === 0 && outside(a) === 0, 'the winner touches down or steps out first at t=' + t.toFixed(2));
  }
  assert.ok(lostAt !== null && lostAt >= 0.35, 'b loses, and not before t=0.35 (was ' + lostAt + ')');

  // Finish: the way b lost matches the declared result.
  const s1 = R.sample(move, 1), b1 = R.solve(s1.b);
  if (move.result === 'out') assert.ok(outside(b1) > 0, 'b ends with a foot outside the ring');
  else assert.ok(R.contacts(b1).length > 0, 'b ends touching the ground with more than feet');
};
