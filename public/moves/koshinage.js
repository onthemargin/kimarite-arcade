// Koshinage — hip throw. a (blue belt, starts left) wins; b (red belt) is loaded onto the hip and rolled over it.
(function (root) {
  'use strict';
  const move = {
    id: 'koshinage',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner turns in, bends over so the other wrestler is lying across his hips, then rolls him off onto the clay.',
    watch: 'Red\'s feet leaving the clay as he is carried on Blue\'s hip.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue wraps an arm around Red\'s waist' },
      { t: 0.44, text: 'Blue turns and backs his hips in' },
      { t: 0.62, text: 'Red is lifted onto Blue\'s hip' },
      { t: 0.88, text: 'Red rolls off onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 22, head: -14, armN: [78, 24], armF: [52, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 20, head: -10, armN: [84, 20], armF: [56, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: 0, lean: 0, head: 0, armN: [0, 30], armF: [0, 30], legN: [8, 16], legF: [-8, 16], face: -1 },
                 b: { x: 13, lean: 14 } },
      { t: 0.6,  a: { x: 3, lean: 58, head: -14, armN: [-56, -34], armF: [40, 60], legN: [30, 46], legF: [-22, 34] },
                 b: { x: 8, lift: 6, rot: 24, lean: 36, head: -10, armN: [90, 10], armF: [60, 20], legN: [14, 24], legF: [-14, 20] }, ease: 'out' },
      { t: 0.74, a: { x: 3, lean: 80, armN: [-30, -30], legN: [20, 30], legF: [-16, 24] },
                 b: { x: 0, lift: 12, rot: 112, lean: 20, legN: [34, 44], legF: [-10, 30] } },
      { t: 0.88, a: { x: 5, lean: 66, armN: [30, 20], armF: [30, 30] },
                 b: { x: -19, lift: 0, rot: 256, lean: 6, head: -10, armN: [70, 20], armF: [50, 20], legN: [26, 34], legF: [-6, 24] }, ease: 'linear' },
      { t: 1,    a: { x: 10, lean: 40, head: -16, armN: [30, 20], armF: [20, 20], legN: [24, 34], legF: [-12, 24] },
                 b: { x: -25, rot: 270, lean: 0, head: -6, armN: [70, 10], armF: [40, 10], legN: [8, 12], legF: [-6, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
