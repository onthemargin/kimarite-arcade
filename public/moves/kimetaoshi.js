// Kimetaoshi — arm-clamp force-down. a (blue belt, starts left) wins; b (red belt) has both arms clamped from outside and is forced over onto his back.
(function (root) {
  'use strict';
  const move = {
    id: 'kimetaoshi',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: "The winner wraps his arms over both of the other wrestler's arms, squeezes them tight and bears him down onto the clay.",
    watch: "Blue's arms clamped over Red's arms, then Red buckling backwards.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Red gets both arms inside' },
      { t: 0.38, text: 'Blue clamps down on them from outside' },
      { t: 0.6, text: 'Blue leans his weight onto the trapped arms' },
      { t: 0.9, text: 'Red is forced onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 20, head: -12, armN: [60, 60], armF: [48, 62], legN: [44, 64], legF: [-16, 38] },
                 b: { x: 13, lean: 30, head: -14, armN: [62, 30], armF: [52, 30], legN: [42, 60], legF: [-16, 36] } },
      { t: 0.38, a: { x: -11, lean: 8, head: -6, armN: [48, 96], armF: [38, 98], legN: [30, 44], legF: [-16, 30] },
                 b: { x: 12, lean: 4, head: 8, armN: [84, 8], armF: [74, 10], legN: [22, 26], legF: [-10, 16] } },
      { t: 0.5,  a: { x: -5, lean: 14, legN: [40, 54], legF: [-16, 34] },
                 b: { x: 18, lean: -6, legN: [30, 36], legF: [-4, 30] } },
      { t: 0.64, a: { x: 4, lean: 30, head: -16, legN: [46, 64], legF: [-22, 30] },
                 b: { x: 27, rot: -26, lean: -6, head: 10, legN: [44, 56], legF: [14, 44] }, ease: 'in' },
      { t: 0.78, a: { x: 9, lean: 42, armN: [56, 70], armF: [46, 72] },
                 b: { x: 33, rot: -62, lean: -4, legN: [60, 60], legF: [30, 50] }, ease: 'linear' },
      { t: 0.9,  a: { x: 11, lean: 40, armN: [60, 40], armF: [50, 40] },
                 b: { x: 36, rot: -88, lean: 0, head: 0, armN: [60, 30], armF: [40, 30], legN: [50, 50], legF: [20, 40] }, ease: 'linear' },
      { t: 1,    a: { x: 11, lean: 22, head: -14, armN: [40, 24], armF: [26, 26], legN: [34, 46], legF: [-14, 28] },
                 b: { x: 37, rot: -90, lean: 0, head: 0, armN: [30, 30], armF: [10, 30], legN: [30, 40], legF: [6, 20] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
