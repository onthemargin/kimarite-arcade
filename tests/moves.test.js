const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../public/catalog.js');
const check = require('./contract.js');

const dir = path.join(__dirname, '../public/moves');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort();

test('every move has a move file, and every ready move is one of them', () => {
  assert.deepStrictEqual(files, C.MOVES.map(m => m.id).sort());
  for (const id of C.READY) assert.ok(files.includes(id), id);
});

for (const id of files) {
  test(id + ' meets the move contract', () => {
    const move = require(path.join(dir, id + '.js'));
    assert.strictEqual(move.id, id, 'file name matches id');
    check(move);
    assert.ok(move.video, 'every move declares its cartoon video');
    // A move is listed as ready only once its video is in place.
    const film = path.join(__dirname, '../public/video', id + '.mp4');
    if (C.READY.includes(id)) {
      assert.ok(fs.existsSync(film), 'a ready move ships its video');
      const size = fs.statSync(film).size;
      assert.ok(size > 60 * 1024 && size < 400 * 1024, 'video is between 60 KB and 400 KB: small enough to start quickly');
    }
  });
}
