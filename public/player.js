// Kimarite Arcade — playback timing. A loop holds the starting stance, plays the move,
// then holds the finish. Slow motion stretches only the move. No DOM.
(function (root) {
  'use strict';
  const READY_MS = 700, DONE_MS = 1400;
  const STEP_MS = 1000 / 15;   // the picture changes 15 times a second, like an old cabinet

  const playMs = o => o.seconds * 1000 / o.speed;
  const total = o => READY_MS + playMs(o) + DONE_MS;

  // ms since the loop started -> { t: 0..1 through the move, phase: 'ready' | 'play' | 'done' }
  function at(ms, o) {
    ms = Math.floor((ms % total(o)) / STEP_MS) * STEP_MS;
    if (ms < READY_MS) return { t: 0, phase: 'ready' };
    if (ms < READY_MS + playMs(o)) return { t: (ms - READY_MS) / playMs(o), phase: 'play' };
    return { t: 1, phase: 'done' };
  }

  // The loop time at which the move is at position t (for the scrubber).
  const elapsedFor = (t, o) => READY_MS + t * playMs(o) + STEP_MS / 2;

  const api = { READY_MS: READY_MS, DONE_MS: DONE_MS, STEP_MS: STEP_MS, total: total, at: at, elapsedFor: elapsedFor };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.KAPlayer = api;
})(typeof window !== 'undefined' ? window : globalThis);
