// The page's shape: what a UI change must keep true. No browser needed.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const pub = path.join(__dirname, '../public');
const html = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(pub, 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(pub, 'style.css'), 'utf8');

test('every element the script looks up exists in the page, once', () => {
  const ids = new Set([...app.matchAll(/\$\('([a-z-]+)'\)/g)].map(m => m[1]));
  assert.ok(ids.size >= 10);
  for (const id of ids) assert.strictEqual(html.split('id="' + id + '"').length - 1, 1, 'id="' + id + '"');
});

test('the value proposition leads the page, above the player', () => {
  const header = html.slice(html.indexOf('<header>'), html.indexOf('</header>'));
  assert.match(header, /<h1 class="pitch">[^<]{20,}<\/h1>/);
  assert.ok(html.indexOf('class="pitch"') < html.indexOf('id="film"'));
});

test('the player has no controls: the cartoon just plays, silent and inline', () => {
  assert.match(html, /<video id="film" muted playsinline/);
  assert.doesNotMatch(html, /id="(fast|slow|back|pause|fwd|scrub|looks|look-film|look-pixel)"/);
  assert.doesNotMatch(html, /<video[^>]*\scontrols/);
});

test('the choices are the seven categories, nothing else: no search box, no extra filter', () => {
  assert.match(html, /id="filters"/);
  assert.doesNotMatch(html, /<input/);
  assert.doesNotMatch(app, /most often|'common'|\$\('q'\)/);
  assert.match(app, /C\.CATEGORIES/);
});

test('the headline tells beginners how a bout is won, and what a kimarite is', () => {
  const header = html.slice(html.indexOf('<header>'), html.indexOf('</header>'));
  assert.match(header, /steps out of the ring/);
  assert.match(header, /soles of his feet/);
  assert.match(header, /kimarite/);
  assert.match(header, /kee-mah-ree-teh/);
  assert.strictEqual(html.split('steps out of the ring').length - 1, 1, 'said once, not repeated lower down');
});

test('the page fits a strict content security policy', () => {
  assert.doesNotMatch(html, /<script(?![^>]*\ssrc=)[^>]*>/, 'no inline scripts');
  assert.doesNotMatch(html, /\son[a-z]+=/, 'no inline event handlers');
  assert.doesNotMatch(html, /<(img|iframe|object|embed|form)\b/, 'no images, frames or forms');
  assert.doesNotMatch(html, /(src|action)="https?:/, 'nothing loaded from another origin');
  for (const [name, text] of [['style.css', css], ['app.js', app]]) {
    assert.doesNotMatch(text, /@import|data:|fetch\(|XMLHttpRequest|https?:\/\//, name + ' loads nothing from elsewhere');
  }
  const urls = [...css.matchAll(/url\(([^)]*)\)/g)].map(m => m[1].replace(/["']/g, ''));
  for (const u of urls) {
    assert.match(u, /^fonts\/[a-z-]+\.woff2$/, 'the stylesheet loads only our own font files: ' + u);
    assert.ok(fs.existsSync(path.join(pub, u)), u + ' exists');
  }
  const scripts = [...html.matchAll(/<script src="([^"]+)" defer><\/script>/g)].map(m => m[1]);
  assert.deepStrictEqual(scripts, ['catalog.js', 'rig.js', 'raster.js', 'player.js', 'app.js']);
});

test('it works on a phone and respects reduced motion', () => {
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1"/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@keyframes/, 'the end card is animated');
});

test('wide screens: the choices are on the left, the cartoon on the right, and the page does not scroll', () => {
  const wide = css.slice(css.indexOf('@media (min-width: 900px)'));
  assert.match(wide, /grid-template-areas:\s*"browse stage"/);
  assert.match(wide, /height:\s*100dvh/);
});

test('categories fold: each is a button that says whether it is open', () => {
  assert.match(app, /C\.shelf\(/);
  assert.match(app, /aria-expanded/);
});

test('the display font ships with its licence', () => {
  assert.match(css, /@font-face/);
  assert.match(css, /font-display:\s*swap/);
  assert.match(fs.readFileSync(path.join(pub, 'fonts/OFL.txt'), 'utf8'), /SIL Open Font License/);
});
