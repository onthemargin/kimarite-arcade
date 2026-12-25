// Tsukiotoshi — thrust-down twist. a (blue belt, starts left) wins; b (red belt) is pushed down sideways onto the clay.
(function (root) {
  'use strict';
  const move = {
    id: 'tsukiotoshi',
    result: 'down',
    seconds: 2.8,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner steps to one side and, with a hand on the other wrestler\'s ribs or shoulder, shoves him down onto the clay.',
    watch: 'Blue slipping to the side as Red pushes, then the hand pressing down.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.26, text: 'They push chest to chest, no belt grip' },
      { t: 0.5, text: 'Blue slips aside, hand on Red\'s ribs' },
      { t: 0.7, text: 'Blue shoves down and across' },
      { t: 0.88, text: 'Red hits the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 24, head: -16, armN: [82, 20], armF: [70, 25], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 28, head: -14, armN: [78, 22], armF: [66, 28], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -19, lean: 16, legN: [30, 50], legF: [-24, 30] },
                 b: { x: 7, lean: 38, legN: [52, 60], legF: [-26, 22] } },
      { t: 0.6,  a: { x: -25, lean: 6, head: -4, armN: [112, -34], armF: [60, 40], legN: [24, 40], legF: [-32, 26] },
                 b: { x: 3, lean: 52, head: -20, armN: [60, 30], armF: [50, 30], legN: [58, 62], legF: [-30, 16] }, front: 'a' },
      { t: 0.74, a: { x: -32, lean: 22, armN: [78, -20], armF: [40, 40], legN: [30, 40], legF: [-28, 24] },
                 b: { x: 2, rot: 40, lean: 40, armN: [110, 20], armF: [100, 20], legN: [30, 70], legF: [-50, 10] }, ease: 'in' },
      { t: 0.88, a: { x: -38, lean: 30, armN: [56, 0] },
                 b: { x: 4, rot: 84, lean: 10, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -42, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 5, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
