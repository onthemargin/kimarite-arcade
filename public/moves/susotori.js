// Susotori — ankle grab. a (blue belt, starts left) wins; b (red belt) steps in to throw, and blue ducks, grabs that ankle and pulls it up so he falls backwards.
(function (root) {
  'use strict';
  const move = {
    id: 'susotori',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.58, 1] },
    what: 'When the other wrestler steps in to throw, the winner ducks, grabs his ankle and pulls it up so he falls over backwards.',
    watch: 'Blue dropping low, and his hand on Red\'s ankle.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.3, text: 'Red steps in to try a throw' },
      { t: 0.46, text: 'Blue ducks low and grabs Red\'s ankle' },
      { t: 0.64, text: 'Blue pulls the ankle up high' },
      { t: 0.87, text: 'Red falls over backwards. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.36, a: { x: -15, lean: 36, head: -20, armN: [60, 30], armF: [50, 30], legN: [50, 70], legF: [-10, 36] },
                 b: { x: 8, lean: 20, head: -10, armN: [100, -20], armF: [70, 30], legN: [50, 40], legF: [-30, 24] } },
      { t: 0.48, a: { x: -20, lean: 68, head: -40, armN: [84, 10], armF: [70, 20], legN: [60, 90], legF: [-10, 60] },
                 b: { x: 8, lean: 16 }, front: 'a' },
      { t: 0.58, a: { x: -22, lean: 56, armN: [84, 24] },
                 b: { x: 9, lean: 0, head: 0, armN: [90, 30], armF: [80, 30], legN: [72, 12], legF: [-8, 18] } },
      { t: 0.72, a: { x: -13, lean: 24, head: -14, armN: [100, 30], armF: [50, 30], legN: [40, 56], legF: [-18, 34] },
                 b: { x: 14, rot: -36, head: 6, armN: [110, 30], armF: [100, 30], legN: [90, 6], legF: [0, 20] }, ease: 'in' },
      { t: 0.86, a: { x: -9, lean: 20, armN: [90, 30] },
                 b: { x: 21, rot: -80, armN: [120, 20], armF: [100, 20], legN: [82, 10], legF: [30, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -8, lean: 12, head: -10, armN: [25, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 23, rot: -90, lean: 0, head: 8, armN: [110, 20], armF: [85, 25], legN: [60, 30], legF: [15, 30] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
