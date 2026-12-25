// Tsukidashi — thrust out. a (blue belt, starts left) wins; b (red belt) is knocked back out of the ring by open-hand thrusts.
(function (root) {
  'use strict';
  const move = {
    id: 'tsukidashi',
    result: 'out',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner never grabs hold: he hits the other wrestler\'s chest with one open hand after the other until he is knocked out of the ring.',
    watch: 'Blue\'s arms pumping like pistons, and the gap between the two wrestlers.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue thrusts at Red\'s chest, hand after hand' },
      { t: 0.45, text: 'Each thrust knocks Red back a step' },
      { t: 0.62, text: 'Red is at the straw edge' },
      { t: 0.8 , text: 'One last thrust and Red is out. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -15, lean: 30, armN: [60, 60], armF: [40, 70] },
                 b: { x: 15, lean: 30, armN: [60, 60], armF: [40, 70] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 24, armN: [104, 4], armF: [30, 100], legN: [20, 50], legF: [-30, 22] },
                 b: { x: 21, lean: 6, head: -4, armN: [70, 60], armF: [50, 60], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.38, a: { x: -6, armN: [30, 100], armF: [104, 4], legN: [50, 68], legF: [-14, 42] },
                 b: { x: 29, lean: 0, legN: [38, 40], legF: [0, 40] } },
      { t: 0.5,  a: { x: 2, armN: [104, 4], armF: [30, 100], legN: [20, 50], legF: [-30, 22] },
                 b: { x: 37, lean: -4, legN: [18, 34], legF: [-20, 20] } },
      { t: 0.6,  a: { x: 9, armN: [30, 100], armF: [104, 4], legN: [50, 68], legF: [-14, 42] },
                 b: { x: 43, lean: -8, head: 4, armN: [90, 50], armF: [80, 50], legN: [30, 36], legF: [-4, 36] } },
      { t: 0.76, a: { x: 18, lean: 32, armN: [112, 4], armF: [108, 4], legN: [20, 50], legF: [-30, 22] },
                 b: { x: 50, lean: -16, head: 8, armN: [120, 30], armF: [110, 30], legN: [22, 30], legF: [-24, 14] } },
      { t: 0.9,  a: { x: 22, lean: 30 },
                 b: { x: 60, lean: -8, armN: [70, 40], armF: [60, 40], legN: [10, 26], legF: [-30, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 24, lean: 14, head: -6, armN: [40, 30], armF: [25, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 68, lean: 4, head: -4, armN: [20, 20], armF: [10, 20], legN: [14, 22], legF: [-12, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
