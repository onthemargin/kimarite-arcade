// Tokkurinage — two-hand head twist. a (blue belt, starts left) wins; b (red belt) is twisted down by the head.
(function (root) {
  'use strict';
  const move = {
    id: 'tokkurinage',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner clamps both hands around the other wrestler\'s head or neck and twists him sideways down onto the clay.',
    watch: 'Both of Blue\'s hands on Red\'s head, like holding a bottle by the neck.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Red comes in low, head first' },
      { t: 0.44, text: 'Blue clamps both hands on Red\'s head' },
      { t: 0.66, text: 'Blue steps back and twists the head' },
      { t: 0.88, text: 'Red rolls onto the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -14, lean: 10, head: -6, armN: [104, 10], armF: [92, 14], legN: [40, 56], legF: [-18, 36] },
                 b: { x: 12, lean: 40, head: -22, armN: [62, 30], armF: [50, 34], legN: [46, 62], legF: [-20, 36] } },
      { t: 0.44, a: { x: -15, lean: 12, armN: [100, 34], armF: [86, 40] },
                 b: { x: 11, lean: 44 } },
      { t: 0.6,  a: { x: -21, lean: 4, head: -4, armN: [88, 44], armF: [72, 52], legN: [26, 42], legF: [-32, 28] },
                 b: { x: 7, lean: 54, head: -30, armN: [50, 40], armF: [36, 40], legN: [58, 64], legF: [-30, 16] }, front: 'a' },
      { t: 0.74, a: { x: -30, lean: 14, armN: [66, 40], armF: [52, 46], legN: [28, 38], legF: [-30, 24] },
                 b: { x: 5, rot: 40, lean: 40, head: -40, armN: [100, 20], armF: [90, 20], legN: [30, 70], legF: [-50, 10] }, ease: 'in' },
      { t: 0.88, a: { x: -38, lean: 30, armN: [50, 20], armF: [40, 26] },
                 b: { x: 5, rot: 84, lean: 10, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -42, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 6, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
