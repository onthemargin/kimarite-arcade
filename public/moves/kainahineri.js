// Kainahineri — two-hand arm twist. a (blue belt, starts left) wins; b (red belt) is twisted down by one arm held in both of blue's.
(function (root) {
  'use strict';
  const move = {
    id: 'kainahineri',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner wraps both arms around one of the other wrestler\'s arms and twists it over until he rolls down onto the clay.',
    watch: 'Blue holding one arm with both of his, and wrenching it downwards.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue wraps both arms around Red\'s arm' },
      { t: 0.5,  text: 'Blue drops his weight and twists the arm' },
      { t: 0.7,  text: 'Red is rolled over sideways' },
      { t: 0.86, text: 'Red goes down on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 22, head: -14, armN: [96, 24], armF: [86, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 28, head: -14, armN: [96, 6], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: -10, lean: 18, armN: [82, 60], armF: [72, 66] },
                 b: { x: 11, lean: 32, armN: [100, 4] } },
      { t: 0.55, a: { x: -8, lean: 34, head: -18, armN: [64, 50], armF: [54, 56], legN: [50, 70], legF: [-20, 40] },
                 b: { x: 11, lean: 34, rot: -6, head: -4, armN: [110, 0], legN: [30, 50], legF: [-20, 34] } },
      { t: 0.7,  a: { x: -6, lean: 40, armN: [50, 40], armF: [40, 46] },
                 b: { x: 15, rot: -40, lean: 14, head: 4, armN: [120, 0], armF: [40, 30], legN: [50, 70], legF: [10, 50] }, ease: 'in' },
      { t: 0.85, a: { x: -5, lean: 42, armN: [36, 26], armF: [26, 30] },
                 b: { x: 20, rot: -82, lean: 2, armN: [80, 10], armF: [20, 20], legN: [50, 60], legF: [20, 40] }, ease: 'linear' },
      { t: 1,    a: { x: -8, lean: 14, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 22, rot: -90, lean: 0, head: 4, armN: [20, 20], armF: [-10, 20], legN: [44, 62], legF: [10, 20] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
