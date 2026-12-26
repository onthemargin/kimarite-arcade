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

test('every move can be watched', () => {
  assert.deepStrictEqual(C.READY.slice().sort(), C.MOVES.map(m => m.id).sort());
});

test('ready moves are real moves, listed once', () => {
  for (const id of C.READY) assert.ok(C.MOVES.some(m => m.id === id), id);
  assert.strictEqual(new Set(C.READY).size, C.READY.length);
  assert.ok(C.READY.includes('yorikiri') && C.READY.includes('uwatenage'));
});

test('one move is always selected: the one asked for, or the most common move', () => {
  assert.strictEqual(C.pick('uwatenage'), 'uwatenage');
  assert.strictEqual(C.pick('oshidashi'), 'oshidashi');
  assert.strictEqual(C.pick(''), 'yorikiri');
  assert.strictEqual(C.pick('nonsense'), 'yorikiri');
  assert.ok(C.isReady(C.pick('')));
});

test('the list can be narrowed by group', () => {
  assert.strictEqual(C.find({}).length, 87);
  assert.strictEqual(C.find({ cat: 'all' }).length, 87);
  assert.strictEqual(C.find({ cat: 'nagete' }).length, 13);
  assert.deepStrictEqual(C.find({ cat: 'ready' }).map(m => m.id).sort(), C.READY.slice().sort());
  const common = C.find({ cat: 'common' });
  assert.ok(common.length > 10 && common.every(m => m.common));
});

test('the list can be searched by English or Japanese name, ignoring case and long-vowel marks', () => {
  assert.ok(C.find({ q: 'THROW' }).length >= 10);
  assert.ok(C.find({ q: 'throw' }).every(m => /throw/i.test(m.en)));
  assert.ok(C.find({ q: 'omata' }).some(m => m.jp === 'Ōmata'));
  assert.deepStrictEqual(C.find({ q: 'far-thigh' }).map(m => m.id), ['omata']);
  assert.deepStrictEqual(C.find({ q: '  Yorikiri ' }).map(m => m.id), ['yorikiri']);
  assert.deepStrictEqual(C.find({ q: 'push', cat: 'kihonwaza' }).map(m => m.id), ['oshidashi', 'oshitaoshi']);
  assert.deepStrictEqual(C.find({ q: 'zzz' }), []);
});

test('moves that can be watched come first', () => {
  const all = C.find({});
  const firstSoon = all.findIndex(m => !C.READY.includes(m.id));
  assert.ok(firstSoon === -1 || firstSoon === C.READY.length);
});

// ---- the shelf: categories that fold, so all 87 choices fit beside the cartoon ----
test('the shelf lists every category, with only the one holding the current move open', () => {
  const s = C.shelf({ current: 'uwatenage' });
  assert.deepStrictEqual(s.map(g => g.cat.id), C.CATEGORIES.map(c => c.id));
  assert.strictEqual(s.reduce((n, g) => n + g.moves.length, 0), 87);
  assert.deepStrictEqual(s.filter(g => g.open).map(g => g.cat.id), ['nagete']);
});

test('a category the person opened stays open, whatever is playing; "none" folds them all', () => {
  assert.deepStrictEqual(C.shelf({ current: 'uwatenage', open: 'sorite' }).filter(g => g.open).map(g => g.cat.id), ['sorite']);
  assert.deepStrictEqual(C.shelf({ current: 'uwatenage', open: 'none' }).filter(g => g.open), []);
  assert.deepStrictEqual(C.shelf({ current: 'uwatenage', open: 'nonsense' }).filter(g => g.open).map(g => g.cat.id), ['nagete']);
});

test('searching or asking for the common moves shows only the groups with a match, all open', () => {
  const s = C.shelf({ current: 'yorikiri', q: 'throw' });
  assert.ok(s.length >= 1 && s.length < 7);
  assert.ok(s.every(g => g.open && g.moves.length > 0 && g.moves.every(m => /throw/i.test(m.en))));
  const common = C.shelf({ current: 'yorikiri', common: true });
  assert.ok(common.every(g => g.open && g.moves.every(m => m.common)));
  assert.strictEqual(common.reduce((n, g) => n + g.moves.length, 0), C.find({ cat: 'common' }).length);
  assert.deepStrictEqual(C.shelf({ current: 'yorikiri', q: 'zzz' }), []);
});
