// Okuritsuridashi — lift out from behind. a (blue belt, starts left) wins; b (red belt) is turned round, picked up from behind and carried out.
(function (root) {
  'use strict';
  const move = {
    id: 'okuritsuridashi',
    result: 'out',
    seconds: 3.6,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: 'The winner gets behind the other wrestler, picks him up by the belt and carries him out of the ring.',
    watch: 'Red\'s feet off the ground as Blue carries him from behind.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue knocks Red\'s shoulder sideways' },
      { t: 0.36, text: 'Red is spun round. Blue is behind him' },
      { t: 0.56, text: 'Blue lifts him off his feet from behind' },
      { t: 0.92, text: 'Red is set down outside. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -12, lean: 20, head: -14, armN: [95, 5], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 14, lean: 10, head: -4, armN: [50, 40], armF: [70, 30], legN: [24, 36], legF: [-10, 28] } },
      { t: 0.36, a: { x: -6, lean: 18, armN: [80, 10], armF: [70, 15], legN: [30, 50], legF: [-24, 30] },
                 b: { x: 16, lean: 0, head: 0, face: 1, armN: [20, 30], armF: [-10, 30], legN: [8, 18], legF: [-8, 18] } },
      { t: 0.5,  a: { x: 3, lean: 24, head: -16, armN: [65, 25], armF: [55, 30], legN: [56, 76], legF: [-10, 46] },
                 b: { x: 16, lean: 8, head: -8, armN: [50, 40], armF: [30, 40], legN: [20, 28], legF: [-10, 24] } },
      { t: 0.6,  a: { x: 6, lean: -4, head: -4, armN: [62, 30], armF: [52, 35], legN: [20, 30], legF: [-14, 24] },
                 b: { x: 18, lift: 8, lean: -8, head: 2, armN: [70, 60], armF: [50, 60], legN: [24, 32], legF: [6, 26] } },
      { t: 0.72, a: { x: 20, legN: [36, 44], legF: [-22, 20] },
                 b: { x: 32, legN: [30, 20], legF: [0, 34] } },
      { t: 0.84, a: { x: 33, legN: [10, 30], legF: [-28, 22] },
                 b: { x: 46, legN: [20, 34], legF: [10, 20] } },
      { t: 0.93, a: { x: 39, lean: 18, head: -12, armN: [86, 4], armF: [76, 8], legN: [40, 56], legF: [-16, 36] },
                 b: { x: 60, lift: 0, lean: 6, head: -6, armN: [40, 40], armF: [20, 40], legN: [14, 22], legF: [-8, 18] } },
      { t: 1,    a: { x: 39, lean: 10, head: -8, armN: [40, 30], armF: [25, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 64, lean: 8, armN: [25, 20], armF: [10, 20], legN: [16, 24], legF: [-10, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
