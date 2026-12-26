// Kimarite Arcade — the page: plays the selected move on a loop and builds the move list.
// There are no player controls: a move plays, an end card names it, and it plays again.
// Move files are fetched only when a move is opened.
(function (root) {
  'use strict';
  const R = root.KARig, G = root.KARaster, P = root.KAPlayer, C = root.KACatalog;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const still = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const ctx = $('stage').getContext('2d');
  const image = ctx.createImageData(R.W, R.H);
  const buf = new Uint8Array(R.W * R.H);

  // ---- move files register themselves here ----
  const loaded = {}, waiting = {};
  root.KAMoves = { add: function (m) { loaded[m.id] = m; if (waiting[m.id]) { waiting[m.id](m); delete waiting[m.id]; } } };
  function load(id, then) {
    if (loaded[id]) return then(loaded[id]);
    waiting[id] = then;
    const s = document.createElement('script');
    s.src = 'moves/' + id + '.js';
    document.head.appendChild(s);
  }

  // ---- playback ----
  let move = null, entry = null, elapsed = 0, last = 0, shown = '';

  // The cartoon video. The pixel replay on the canvas stands in only if a video cannot play;
  // while a video is loading the screen waits, so the pixel version never flashes up first.
  const film = $('film');
  let filmOk = false, filmFailed = false, replay = 0;
  const mode = () => (move ? P.screen({ video: !!move.video, loaded: filmOk, failed: filmFailed }) : 'wait');
  const filming = () => mode() === 'film';
  const filmFrac = () => (film.duration ? film.currentTime / film.duration : 0);
  function playFilm() { film.playbackRate = P.VIDEO_RATE; const p = film.play(); if (p && p.catch) p.catch(function () {}); }
  function applyFilm() {
    const m = mode();
    film.hidden = m === 'pixel';
    $('stage').hidden = m !== 'pixel';
    root.clearTimeout(replay);
    if (m === 'film' && !still) playFilm();
    shown = '';
  }
  film.addEventListener('loadeddata', function () { filmOk = true; applyFilm(); });
  film.addEventListener('error', function () { if (move && move.video) { filmFailed = true; applyFilm(); } });
  // End of the clip: the end card shows for a short pause, then the clip plays again.
  film.addEventListener('ended', function () {
    if (still) return;
    replay = root.setTimeout(function () { if (filming()) { film.currentTime = 0; playFilm(); } }, P.DONE_MS);
  });
  film.addEventListener('play', function () { shown = ''; });
  $('banner').style.setProperty('--hold', P.DONE_MS + 'ms');
  if (still) film.controls = true;   // no autoplay or looping for people who asked for less motion

  function draw() {
    if (!move) return;
    if (mode() === 'wait') {
      if (shown !== 'wait') { shown = 'wait'; $('cue').textContent = 'Loading…'; $('banner').hidden = true; }
      return;
    }
    const st = filming()
      ? { t: P.moveT(filmFrac(), move.video), phase: film.ended ? 'done' : 'play' }
      : P.at(still ? P.READY_MS : elapsed, { seconds: move.seconds });
    const key = move.id + st.phase + st.t + filming();
    if (key === shown) return;
    shown = key;
    if (!filming()) {
      G.rgba(G.frame(R.sample(move, st.t), buf), image.data);
      ctx.putImageData(image, 0, 0);
    }

    let cue = '';
    for (const c of move.cues) if (st.t >= c.t) cue = c.text;
    $('cue').textContent = st.phase === 'ready' ? 'Ready…' : cue || '\u00a0';
    $('banner').hidden = st.phase !== 'done';   // un-hiding restarts the end card's animation
  }

  function tick(ts) {
    if (last) elapsed += Math.min(100, ts - last);
    last = ts;
    draw();
    root.requestAnimationFrame(tick);
  }

  // ---- choosing a move ----
  function show(id) {
    const e = C.MOVES.find(m => m.id === id);
    if (!e) return;
    load(id, function (m) {
      move = m; entry = e; elapsed = 0; shown = '';
      filmOk = false; filmFailed = false;
      $('banner').hidden = true;
      if (m.video) { film.src = 'video/' + id + '.mp4'; film.load(); } else film.removeAttribute('src');
      applyFilm();
      const cat = C.CATEGORIES.find(c => c.id === e.cat);
      $('name-en').textContent = e.en;
      $('name-jp').textContent = e.jp;
      $('name-cat').textContent = cat.en;
      $('end-jp').textContent = e.jp + '!';
      $('end-en').textContent = e.en;
      $('what').textContent = m.what;
      $('watch').textContent = 'Watch for: ' + m.watch;
      const label = e.jp + ', ' + e.en + '. ' + m.what;
      $('stage').setAttribute('aria-label', 'Pixel-art replay of ' + label);
      film.setAttribute('aria-label', 'Cartoon of ' + label);
      mark();
    });
  }
  const current = () => C.pick(root.location.hash.slice(1));
  function mark() {
    const id = current();
    for (const b of document.querySelectorAll('.move')) b.setAttribute('aria-current', String(b.dataset.id === id));
  }

  // ---- the list of all 87: filter chips, search, then the moves grouped by category ----
  let cat = 'all';
  const FILTERS = [{ id: 'all', en: 'All' }]
    .concat(C.READY.length < C.MOVES.length ? [{ id: 'ready', en: 'Ready to watch' }] : [])
    .concat([{ id: 'common', en: 'Seen most often' }], C.CATEGORIES);

  function buildFilters() {
    for (const f of FILTERS) {
      const b = el('button', 'filter', f.en);
      b.type = 'button';
      b.dataset.cat = f.id;
      b.appendChild(el('span', 'n', String(C.find({ cat: f.id }).length)));
      b.addEventListener('click', function () { cat = f.id; buildList(); });
      $('filters').appendChild(b);
    }
  }

  function moveButton(m) {
    const b = el('button', 'move');
    b.type = 'button';
    b.dataset.id = m.id;
    b.appendChild(el('span', 'e', m.en));
    b.appendChild(el('span', 'j', m.jp));
    if (C.isReady(m.id)) {
      b.addEventListener('click', function () {
        root.location.hash = m.id;
        $('film').closest('.player').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'nearest' });
      });
    } else {
      b.disabled = true;
      b.appendChild(el('span', 'sr-only', 'Soon'));
    }
    return b;
  }

  function buildList() {
    const list = $('list'), hits = C.find({ cat: cat, q: $('q').value });
    list.textContent = '';
    for (const c of C.CATEGORIES) {
      const moves = hits.filter(m => m.cat === c.id);
      if (!moves.length) continue;
      const sec = el('div', 'cat');
      const h = el('h3', '', c.en);
      h.appendChild(el('small', '', c.jp + ' · ' + moves.length));
      sec.appendChild(h);
      sec.appendChild(el('p', '', c.blurb));
      const grid = el('div', 'grid');
      for (const m of moves) grid.appendChild(moveButton(m));
      sec.appendChild(grid);
      list.appendChild(sec);
    }
    $('none').hidden = hits.length > 0;
    for (const b of document.querySelectorAll('.filter')) b.setAttribute('aria-pressed', String(b.dataset.cat === cat));
    mark();
  }

  $('q').addEventListener('input', buildList);
  root.addEventListener('hashchange', function () { show(current()); });

  const complete = C.READY.length === C.MOVES.length;
  $('count').textContent = C.READY.length + ' ready to watch';
  $('count').hidden = $('legend').hidden = complete;
  buildFilters();
  buildList();
  show(current());
  root.requestAnimationFrame(tick);
})(window);
