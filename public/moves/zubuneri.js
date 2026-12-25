// Zubuneri — head-pivot twist. a (blue belt, starts left) wins; b (red belt) is twisted down around the winner's head.
(function (root) {
  'use strict';
  const move = {
    id: 'zubuneri',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner plants his head in the other wrestler\'s chest, holds his arm, and twists him down using the head as the pivot.',
    watch: 'Blue\'s head buried in Red\'s chest the whole time Red is turning.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue ducks his head into Red\'s chest' },
      { t: 0.44, text: 'Blue grips Red\'s arm at the elbow' },
      { t: 0.64, text: 'Blue twists, head still planted' },
      { t: 0.88, text: 'Red goes down on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -9, lean: 52, head: 4, armN: [70, 40], armF: [56, 40], legN: [50, 70], legF: [-24, 40] },
                 b: { x: 14, lean: 8, head: -4, armN: [70, 20], armF: [56, 26], legN: [34, 46], legF: [-18, 32] } },
      { t: 0.44, a: { x: -6, lean: 56, armN: [84, 50], armF: [60, 46] },
                 b: { x: 16, lean: 4, armN: [60, 30] }, front: 'a' },
      { t: 0.6,  a: { x: -3, lean: 58, head: 8, armN: [70, 76], armF: [96, 20], legN: [56, 78], legF: [-32, 44] },
                 b: { x: 18, rot: -8, lean: 0, head: 0, armN: [70, 20], armF: [40, 30], legN: [30, 30], legF: [-10, 26] } },
      { t: 0.74, a: { x: 0, lean: 56, armN: [50, 90], armF: [100, 10] },
                 b: { x: 22, rot: -44, lean: 0, armN: [60, 30], armF: [10, 30], legN: [50, 30], legF: [10, 30] }, ease: 'in' },
      { t: 0.88, a: { x: 0, lean: 36, head: -10, armN: [50, 30], armF: [50, 30], legN: [40, 56], legF: [-24, 36] },
                 b: { x: 26, rot: -84, lean: 2, head: 6, armN: [30, 20], armF: [-20, 10], legN: [50, 60], legF: [20, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -3, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 27, rot: -90, lean: 0, head: 8, armN: [24, 20], armF: [-24, 10], legN: [40, 56], legF: [10, 20] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
