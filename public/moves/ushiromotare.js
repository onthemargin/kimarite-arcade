// Ushiromotare — backward lean-out. a (blue belt, starts left) wins; b (red belt) gets behind him and is backed out of the ring.
(function (root) {
  'use strict';
  const move = {
    id: 'ushiromotare',
    result: 'out',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: 'With the other wrestler behind him, the winner leans his back into him and walks backwards until he is pushed out of the ring.',
    watch: 'Blue facing the wrong way: he wins with his back, not his hands.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: "Red slips round toward Blue's side" },
      { t: 0.42, text: 'Blue is turned: Red is behind him' },
      { t: 0.62, text: 'Blue leans back and walks backwards' },
      { t: 0.93, text: 'Red is backed out. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -8, lean: 30, head: -18, armN: [60, 30], armF: [45, 35], legN: [46, 64], legF: [-18, 40] },
                 b: { x: 10, lean: 20, head: -10, armN: [70, 30], armF: [60, 30], legN: [34, 48], legF: [-18, 32] }, front: 'b' },
      { t: 0.4,  a: { x: 0, face: -1, lean: 10, head: -6, armN: [30, 40], armF: [20, 40], legN: [30, 44], legF: [-14, 30] },
                 b: { x: 15, lean: 22, armN: [74, 24], armF: [64, 24] }, front: 'a' },
      { t: 0.5,  a: { x: 2, lean: -16, head: 6, armN: [10, 50], armF: [0, 50], legN: [34, 30], legF: [4, 24] },
                 b: { x: 17, lean: 10, head: -4, armN: [80, 20], armF: [70, 20], legN: [30, 40], legF: [-16, 28] } },
      { t: 0.64, a: { x: 12, lean: -20, legN: [16, 30], legF: [-18, 14] },
                 b: { x: 27, lean: 4, legN: [38, 40], legF: [0, 40] } },
      { t: 0.78, a: { x: 23, legN: [36, 30], legF: [2, 24] },
                 b: { x: 38, lean: 0, legN: [18, 34], legF: [-26, 20] } },
      { t: 0.86, a: { x: 29, legN: [16, 30], legF: [-18, 14] },
                 b: { x: 44, lean: -6, head: 6, armN: [100, 30], armF: [90, 30], legN: [36, 38], legF: [-4, 40] }, ease: 'linear' },
      { t: 0.93, a: { x: 34, lean: -22, legN: [34, 30], legF: [0, 24] },
                 b: { x: 55, lean: -8, legN: [10, 26], legF: [-30, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 35, lean: 6, head: -6, armN: [20, 20], armF: [10, 20], legN: [24, 30], legF: [-8, 20] },
                 b: { x: 67, lean: 4, head: -4, armN: [20, 20], armF: [10, 20], legN: [14, 22], legF: [-12, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
