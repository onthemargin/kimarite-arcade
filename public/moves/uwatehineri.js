// Uwatehineri — overarm twist. a (blue belt, starts left) wins; b (red belt) is wrenched down by the belt.
(function (root) {
  'use strict';
  const move = {
    id: 'uwatehineri',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner grips the belt with an arm over the other wrestler\'s arm and wrenches him down to that side without turning away.',
    watch: 'Blue\'s arm over the top, and Blue staying square while Red drops.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue reaches over the arm for the belt' },
      { t: 0.48, text: 'Blue sinks low and holds his ground' },
      { t: 0.66, text: 'Blue wrenches the belt downwards' },
      { t: 0.88, text: 'Red is twisted onto the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 24, head: -16, armN: [96, -30], armF: [50, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 26, head: -14, armN: [60, 30], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.46, a: { x: -14, lean: 30, armN: [88, -40], legN: [54, 76], legF: [-26, 44] },
                 b: { x: 12, lean: 30 } },
      { t: 0.6,  a: { x: -15, lean: 36, head: -22, armN: [74, -36], armF: [66, 44], legN: [58, 80], legF: [-32, 44] },
                 b: { x: 10, lean: 46, head: -20, armN: [50, 40], armF: [40, 40], legN: [62, 84], legF: [-26, 20] }, front: 'b' },
      { t: 0.74, a: { x: -20, lean: 40, armN: [58, -20], armF: [50, 40] },
                 b: { x: 9, rot: 36, lean: 36, armN: [110, 20], armF: [90, 20], legN: [70, 104], legF: [-40, 12] }, ease: 'in' },
      { t: 0.88, a: { x: -30, lean: 34, armN: [48, 0], legN: [36, 50], legF: [-26, 30] },
                 b: { x: 9, rot: 82, lean: 10, head: -30, armN: [150, 10], armF: [130, 20], legN: [20, 50], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -36, lean: 14, head: -14, armN: [24, 20], armF: [12, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 10, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
