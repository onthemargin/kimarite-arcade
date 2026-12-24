const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../public/catalog.js');
const check = require('./contract.js');

const dir = path.join(__dirname, '../public/moves');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort();

test('the ready list is exactly the move files that exist', () => {
  assert.deepStrictEqual(C.READY.slice().sort(), files);
});

for (const id of files) {
  test(id + ' meets the move contract', () => {
    const move = require(path.join(dir, id + '.js'));
    assert.strictEqual(move.id, id, 'file name matches id');
    check(move);
    const film = path.join(__dirname, '../public/video', id + '.mp4');
    assert.strictEqual(fs.existsSync(film), !!move.video, 'a move has a video file exactly when it declares video');
    if (move.video) assert.ok(fs.statSync(film).size < 2 * 1024 * 1024, 'video is under 2 MB');
  });
}
