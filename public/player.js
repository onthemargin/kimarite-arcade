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

  // ---- cartoon video: clips joined end to end ----
  // frac is the position in the video (0..1); video.at are the joins in the video and
  // video.t the matching positions in the move. Returns the position in the move.
  function moveT(frac, video) {
    if (frac <= 0) return 0;
    if (frac >= 1) return 1;
    let i = 1;
    while (video.at[i] < frac) i++;
    const u = (frac - video.at[i - 1]) / (video.at[i] - video.at[i - 1]);
    return video.t[i - 1] + (video.t[i] - video.t[i - 1]) * u;
  }
  // The clips are generated at an easy pace, so "fast" plays them at double speed.
  const videoRate = speed => (speed === 1 ? 2 : 0.5);

  const api = { moveT: moveT, videoRate: videoRate, READY_MS: READY_MS, DONE_MS: DONE_MS, STEP_MS: STEP_MS, total: total, at: at, elapsedFor: elapsedFor };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.KAPlayer = api;
})(typeof window !== 'undefined' ? window : globalThis);
