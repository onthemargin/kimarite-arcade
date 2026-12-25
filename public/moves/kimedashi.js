// Kimedashi — arm-clamp force-out. a (blue belt, starts left) wins; b (red belt) has both arms clamped from outside and is marched out.
(function (root) {
  'use strict';
  const move = {
    id: 'kimedashi',
    result: 'out',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.52, 1] },
    what: "The winner wraps his arms over both of the other wrestler's arms, squeezes them tight and marches him backwards out of the ring.",
    watch: "Blue's arms clamped over the outside of Red's arms. No belt grip.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Red gets both arms inside' },
      { t: 0.38, text: 'Blue clamps down on them from outside' },
      { t: 0.56, text: 'Arms trapped, Red is marched back' },
      { t: 0.92, text: 'Red is forced out. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 20, head: -12, armN: [60, 60], armF: [48, 62], legN: [44, 64], legF: [-16, 38] },
                 b: { x: 13, lean: 30, head: -14, armN: [62, 30], armF: [52, 30], legN: [42, 60], legF: [-16, 36] } },
      { t: 0.38, a: { x: -11, lean: 8, head: -6, armN: [48, 96], armF: [38, 98], legN: [30, 44], legF: [-16, 30] },
                 b: { x: 12, lean: 4, head: 8, armN: [84, 8], armF: [74, 10], legN: [22, 26], legF: [-10, 16] } },
      { t: 0.52, a: { x: -1, lean: 10, legN: [14, 40], legF: [-30, 20] },
                 b: { x: 22, lean: -2, legN: [32, 34], legF: [0, 34] } },
      { t: 0.66, a: { x: 10, legN: [42, 56], legF: [-14, 36] },
                 b: { x: 33, lean: -6, legN: [16, 28], legF: [-24, 18] } },
      { t: 0.8,  a: { x: 20, legN: [14, 40], legF: [-30, 20] },
                 b: { x: 45, lean: -10, head: 12, legN: [32, 34], legF: [-4, 36] } },
      { t: 0.92, a: { x: 28, lean: 14, legN: [42, 56], legF: [-16, 36] },
                 b: { x: 58, lean: -8, legN: [10, 24], legF: [-30, 18] }, ease: 'linear' },
      { t: 1,    a: { x: 30, lean: 10, head: -6, armN: [40, 30], armF: [25, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 67, lean: 4, head: -4, armN: [20, 20], armF: [10, 20], legN: [14, 22], legF: [-12, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
