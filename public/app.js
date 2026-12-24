// Kimarite Arcade — the page: loads a move, plays it on the canvas, wires the controls
// and builds the move list. Move files are fetched only when a move is opened.
(function (root) {
  'use strict';
  const R = root.KARig, G = root.KARaster, P = root.KAPlayer, C = root.KACatalog;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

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

  // ---- playback state ----
  let move = null, entry = null, speed = 1, paused = false, elapsed = 0, last = 0, shown = '';
  const opts = () => ({ seconds: move.seconds, speed: speed });

  // ---- cartoon video, for moves that have one; the pixel replay is the fallback ----
  const film = $('film');
  let look = 'film', filmOk = false, restart = 0;
  const filming = () => !!(move && move.video && look === 'film' && filmOk);
  const filmFrac = () => (film.duration ? film.currentTime / film.duration : 0);
  function playFilm() { const p = film.play(); if (p && p.catch) p.catch(function () {}); }
  function applyLook() {
    const on = filming();
    film.hidden = !on;
    $('stage').hidden = on;
    $('looks').hidden = !(move && move.video && filmOk);
    $('look-film').setAttribute('aria-pressed', String(look === 'film'));
    $('look-pixel').setAttribute('aria-pressed', String(look !== 'film'));
    root.clearTimeout(restart);
    if (on) { film.playbackRate = P.videoRate(speed); if (!paused) playFilm(); } else film.pause();
    shown = '';
  }
  film.addEventListener('loadeddata', function () { filmOk = true; applyLook(); });
  film.addEventListener('error', function () { filmOk = false; applyLook(); });
  film.addEventListener('ended', function () {
    restart = root.setTimeout(function () { if (filming() && !paused) { film.currentTime = 0; playFilm(); } }, P.DONE_MS);
  });

  function draw() {
    if (!move) return;
    const st = filming()
      ? { t: P.moveT(filmFrac(), move.video), phase: film.ended ? 'done' : 'play', pos: filmFrac() }
      : P.at(elapsed, opts());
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
    $('scrub').value = Math.round((st.pos === undefined ? st.t : st.pos) * 1000);

    const banner = $('banner');
    banner.hidden = st.phase !== 'done';
    if (st.phase === 'done' && banner.dataset.id !== move.id) {
      banner.dataset.id = move.id;
      banner.textContent = entry.jp + '!';
      banner.appendChild(el('small', '', entry.en));
    }
  }

  function tick(ts) {
    if (!paused && last) elapsed += Math.min(100, ts - last);
    last = ts;
    draw();
    root.requestAnimationFrame(tick);
  }

  function setPaused(p) {
    paused = p; $('pause').textContent = p ? 'Play' : 'Pause';
    if (!filming()) return;
    root.clearTimeout(restart);
    if (p) film.pause(); else { if (film.ended) film.currentTime = 0; playFilm(); }
  }
  function setSpeed(s) {
    if (move) elapsed = P.elapsedFor(P.at(elapsed, opts()).t, { seconds: move.seconds, speed: s });
    speed = s;
    film.playbackRate = P.videoRate(s);
    $('fast').setAttribute('aria-pressed', String(s === 1));
    $('slow').setAttribute('aria-pressed', String(s !== 1));
  }
  function seek(t) {
    setPaused(true);
    t = Math.max(0, Math.min(0.999, t));
    if (filming()) { film.currentTime = t * film.duration; shown = ''; }
    else elapsed = P.elapsedFor(t, opts());
  }
  const now = () => (!move ? 0 : filming() ? filmFrac() : P.at(elapsed, opts()).t);

  // ---- choosing a move ----
  function show(id) {
    const e = C.MOVES.find(m => m.id === id);
    if (!e || !C.READY.includes(id)) return;
    load(id, function (m) {
      move = m; entry = e; elapsed = 0; shown = '';
      filmOk = false;
      if (m.video) { film.src = 'video/' + id + '.mp4'; film.load(); } else film.removeAttribute('src');
      applyLook();
      const cat = C.CATEGORIES.find(c => c.id === e.cat);
      $('name-en').textContent = e.en;
      $('name-jp').textContent = e.jp;
      $('name-cat').textContent = cat.en;
      $('what').textContent = m.what;
      $('watch').textContent = 'Watch for: ' + m.watch;
      $('stage').setAttribute('aria-label', 'Pixel-art replay of ' + e.jp + ', ' + e.en + '. ' + m.what);
      for (const b of document.querySelectorAll('.move')) b.setAttribute('aria-current', String(b.dataset.id === id));
    });
  }
  function fromHash() {
    const id = root.location.hash.slice(1);
    show(C.READY.includes(id) ? id : C.READY[0]);
  }

  // ---- the list of all 87 ----
  function buildList() {
    const list = $('list');
    const groups = [{ en: 'Ready to watch', jp: '', blurb: 'Tap one to play it.', moves: C.MOVES.filter(m => C.READY.includes(m.id)) }]
      .concat(C.CATEGORIES.map(c => ({ en: c.en, jp: c.jp, blurb: c.blurb, moves: C.MOVES.filter(m => m.cat === c.id) })));
    for (const c of groups) {
      const sec = el('div', 'cat');
      const h = el('h3', '', c.en);
      if (c.jp) h.appendChild(el('small', '', c.jp));
      sec.appendChild(h);
      sec.appendChild(el('p', '', c.blurb));
      const grid = el('div', 'grid');
      for (const m of c.moves) {
        const b = el('button', 'move');
        b.type = 'button';
        b.dataset.id = m.id;
        b.appendChild(el('span', '', m.en));
        b.appendChild(el('span', 'j', m.jp));
        if (C.READY.includes(m.id)) {
          b.addEventListener('click', function () {
            root.location.hash = m.id;
            $('stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
          });
        } else {
          b.disabled = true;
          b.appendChild(el('span', 'soon', 'COMING SOON'));
        }
        grid.appendChild(b);
      }
      sec.appendChild(grid);
      list.appendChild(sec);
    }
    $('count').textContent = C.READY.length + ' ready to watch';
  }

  $('fast').addEventListener('click', () => setSpeed(1));
  $('slow').addEventListener('click', () => setSpeed(0.25));
  $('pause').addEventListener('click', () => setPaused(!paused));
  $('look-film').addEventListener('click', () => { look = 'film'; applyLook(); });
  $('look-pixel').addEventListener('click', () => { look = 'pixel'; applyLook(); });
  const frame = () => (filming() ? 1 / (24 * film.duration) : 1 / 30);   // one picture of the video, or a small step of the replay
  $('back').addEventListener('click', () => seek(now() - frame()));
  $('fwd').addEventListener('click', () => seek(now() + frame()));
  $('scrub').addEventListener('input', e => seek(e.target.value / 1000));
  root.addEventListener('hashchange', fromHash);

  buildList();
  fromHash();
  if (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  root.requestAnimationFrame(tick);
})(window);
