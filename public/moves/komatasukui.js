// Komatasukui — thigh scoop. a (blue belt, starts left) wins; b (red belt) steps a leg forward to resist a throw and has that thigh scooped up.
(function (root) {
  'use strict';
  const move = {
    id: 'komatasukui',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'When the other wrestler steps a leg forward to resist a throw, the winner scoops under that thigh and tips him onto his back.',
    watch: 'Red\'s front leg stepping out, and Blue\'s free hand going under the thigh.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue grips the belt and tries a throw' },
      { t: 0.44, text: 'Red steps a leg forward to stay up' },
      { t: 0.6,  text: 'Blue scoops a hand under that thigh' },
      { t: 0.88, text: 'Red is tipped onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 24, head: -16, armN: [96, -30], armF: [50, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 26, head: -14, armN: [60, 30], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -19, lean: 12, head: -8, armN: [76, -6], armF: [44, 40], legN: [26, 40], legF: [-30, 26] },
                 b: { x: 10, lean: 36, head: -18, legN: [64, 50], legF: [-30, 16] } },
      { t: 0.6,  a: { x: -14, lean: 44, head: -28, armN: [86, -20], armF: [69, 10], legN: [50, 76], legF: [-14, 46] },
                 b: { x: 10, lean: 30, legN: [66, 52] }, front: 'a' },
      { t: 0.74, a: { x: -10, lean: 18, head: -10, armN: [90, 0], armF: [84, 50], legN: [36, 50], legF: [-24, 30] },
                 b: { x: 14, rot: -34, lean: 0, head: 6, armN: [120, 20], armF: [130, 10], legN: [96, 30], legF: [0, 24] }, ease: 'in' },
      { t: 0.88, a: { x: -6, lean: 22, armN: [60, 20], armF: [50, 30], legN: [44, 60], legF: [-18, 36] },
                 b: { x: 22, rot: -84, lean: 0, armN: [150, 10], armF: [160, 10], legN: [50, 20], legF: [10, 20] }, ease: 'linear' },
      { t: 1,    a: { lean: 12, head: -14, armN: [20, 20], armF: [10, 20], legN: [28, 38], legF: [-14, 24] },
                 b: { x: 24, rot: -90, lean: 2, head: 10, armN: [160, 10], armF: [165, 10], legN: [14, 10], legF: [4, 14] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
