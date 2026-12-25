// Okuritaoshi — push down from behind. a (blue belt, starts left) wins; b (red belt) is turned round and shoved down onto his front from behind.
(function (root) {
  'use strict';
  const move = {
    id: 'okuritaoshi',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: 'The winner gets behind the other wrestler and shoves him in the back so he falls flat on his front.',
    watch: 'Blue behind Red, and Red falling forward inside the ring.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue knocks Red\'s shoulder sideways' },
      { t: 0.36, text: 'Red is spun round. Blue is behind him' },
      { t: 0.6, text: 'Blue shoves him hard in the back' },
      { t: 0.88, text: 'Red falls on his front. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -12, lean: 20, head: -14, armN: [95, 5], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 14, lean: 10, head: -4, armN: [50, 40], armF: [70, 30], legN: [24, 36], legF: [-10, 28] } },
      { t: 0.36, a: { x: -6, lean: 18, armN: [80, 10], armF: [70, 15], legN: [30, 50], legF: [-24, 30] },
                 b: { x: 16, lean: 0, head: 0, face: 1, armN: [20, 30], armF: [-10, 30], legN: [8, 18], legF: [-8, 18] } },
      { t: 0.5,  a: { x: 0, lean: 24, head: -18, armN: [100, 0], armF: [90, 5], legN: [48, 66], legF: [-18, 40] },
                 b: { x: 18, lean: 14, head: -10, armN: [50, 40], armF: [30, 40], legN: [30, 40], legF: [-14, 30] } },
      { t: 0.62, a: { x: 6, lean: 36, armN: [100, -5], armF: [92, 0], legN: [30, 50], legF: [-30, 22] },
                 b: { x: 26, rot: 12, lean: 34, armN: [100, 20], armF: [80, 20], legN: [-20, 30], legF: [30, 50] }, ease: 'in' },
      { t: 0.76, a: { x: 8, lean: 30, armN: [80, 10], armF: [70, 15] },
                 b: { x: 32, rot: 52, lean: 20, armN: [130, 20], armF: [110, 20], legN: [-30, 40], legF: [20, 60] }, ease: 'linear' },
      { t: 0.88, a: { x: 8, lean: 20, armN: [50, 20], armF: [40, 25] },
                 b: { x: 35, rot: 86, lean: 6, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: 8, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 36, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
