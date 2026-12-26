// This repository is public. Nothing personal or secret may be committed to it.
// The patterns are assembled from pieces so that this file does not match itself.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const TEXT = /\.(js|json|md|html|css|py|sh|yml|yaml|txt)$|^LICENSE$|^\.gitignore$/;

function tracked() {
  try {
    return execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
  } catch (e) {
    return null;   // not a git checkout (an exported copy): nothing to check
  }
}

const RULES = [
  ['a home directory path', new RegExp('/(ho' + 'me|Us' + 'ers)/[A-Za-z0-9_.-]+/')],
  ['an email address', new RegExp('[A-Za-z0-9._%+-]+@(?!users\\.noreply\\.github\\.com|anthropic\\.com)[A-Za-z0-9-]+\\.[a-z]{2,}')],
  ['a session link', new RegExp('claude\\.ai/' + 'code/')],
  ['a private key', new RegExp('-{5}BEG' + 'IN [A-Z ]*PRIV' + 'ATE KEY')],
  ['an API key or token', new RegExp('AI' + 'za[0-9A-Za-z_-]{20,}|ya' + '29\\.[0-9A-Za-z_-]{20,}|gh[pousr]_[0-9A-Za-z]{30,}|sk-[A-Za-z0-9]{32,}|AK' + 'IA[0-9A-Z]{16}')],
  ['a cloud project or service account', new RegExp('gservice' + 'account\\.com|projects/[a-z][a-z0-9-]{4,}-[0-9]{4,}')],
];

test('no personal details, paths or secrets in the tracked files', (t) => {
  const files = tracked();
  if (!files) return t.skip('not a git checkout');
  for (const f of files.filter(f => TEXT.test(path.basename(f)))) {
    const text = fs.readFileSync(path.join(root, f), 'utf8');
    for (const [what, re] of RULES) assert.ok(!re.test(text), f + ' contains ' + what);
  }
});

test('only the site, its tests and its tools are tracked', (t) => {
  const files = tracked();
  if (!files) return t.skip('not a git checkout');
  const ok = /^(public\/|tests\/|tools\/|\.github\/workflows\/|README\.md$|CLAUDE\.md$|LICENSE$|package\.json$|\.gitignore$)/;
  for (const f of files) assert.ok(ok.test(f), 'unexpected file: ' + f);
  for (const f of files.filter(f => f.startsWith('public/'))) {
    assert.ok(/\.(html|css|js)$|^public\/video\/[a-z]+\.mp4$|^public\/fonts\/([a-z-]+\.woff2|OFL\.txt)$/.test(f), 'the site ships only pages, styles, scripts, videos and its font: ' + f);
  }
});
