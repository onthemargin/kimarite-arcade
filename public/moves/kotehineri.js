// Kotehineri — arm-lock twist. a (blue belt, starts left) wins; b (red belt) has one arm clamped from outside and is twisted down.
(function (root) {
  'use strict';
  const move = {
    id: 'kotehineri',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: 'The winner clamps the other wrestler\'s arm tight under his own from the outside and twists him down onto the clay.',
    watch: 'Red\'s arm trapped under Blue\'s armpit, with no grip on the belt.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue wraps his arm over Red\'s arm' },
      { t: 0.48, text: 'Blue clamps the arm tight and turns' },
      { t: 0.68, text: 'Red is wrenched off his feet' },
      { t: 0.86, text: 'Red hits the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 22, head: -14, armN: [104, -36], armF: [50, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 26, head: -14, armN: [84, 16], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: -12, lean: 22, armN: [80, 40] },
                 b: { x: 11, lean: 30, armN: [90, 10] } },
      { t: 0.56, a: { x: -18, lean: 26, head: -16, armN: [66, 62], armF: [40, 50], legN: [40, 56], legF: [-30, 30] },
                 b: { x: 6, lean: 46, head: -20, armN: [96, 4], armF: [30, 40], legN: [56, 60], legF: [-30, 16] }, front: 'b', ease: 'in' },
      { t: 0.72, a: { x: -24, lean: 36, armN: [46, 50], armF: [30, 40], legN: [44, 60], legF: [-30, 26] },
                 b: { x: 8, rot: 40, lean: 38, armN: [116, 0], armF: [100, 20], legN: [30, 70], legF: [-50, 10] }, ease: 'linear' },
      { t: 0.86, a: { x: -28, lean: 34, armN: [36, 30] },
                 b: { x: 11, rot: 84, lean: 10, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -31, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 12, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
