const test = require('node:test');
const assert = require('node:assert');
const C = require('../public/catalog.js');

test('82 techniques and 5 non-techniques', () => {
  assert.strictEqual(C.MOVES.filter(m => m.cat !== 'hiwaza').length, 82);
  assert.strictEqual(C.MOVES.filter(m => m.cat === 'hiwaza').length, 5);
});

test('category sizes match the official grouping', () => {
  const want = { kihonwaza: 7, nagete: 13, kakete: 18, hinerite: 19, sorite: 6, tokushuwaza: 19, hiwaza: 5 };
  for (const [cat, n] of Object.entries(want)) {
    assert.strictEqual(C.MOVES.filter(m => m.cat === cat).length, n, cat);
  }
  assert.deepStrictEqual(C.CATEGORIES.map(c => c.id).sort(), Object.keys(want).sort());
});

test('every move has a unique lowercase id, a Japanese name and a plain English name', () => {
  const ids = new Set();
  for (const m of C.MOVES) {
    assert.match(m.id, /^[a-z]+$/);
    assert.ok(!ids.has(m.id), 'duplicate ' + m.id);
    ids.add(m.id);
    assert.ok(m.jp && m.en, m.id);
    assert.ok(m.en.length <= 40, m.id + ' English name too long');
  }
});

test('every category has a plain English label first', () => {
  for (const c of C.CATEGORIES) assert.ok(c.en && c.jp && c.blurb, c.id);
});

test('ready moves are real moves', () => {
  for (const id of C.READY) assert.ok(C.MOVES.some(m => m.id === id), id);
  assert.ok(C.READY.includes('yorikiri') && C.READY.includes('uwatenage'));
});
