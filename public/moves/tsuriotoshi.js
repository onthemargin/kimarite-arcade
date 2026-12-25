// Tsuriotoshi — lift and slam. a (blue belt, starts left) wins; b (red belt) is lifted by the belt and dropped onto the clay.
(function (root) {
  'use strict';
  const move = {
    id: 'tsuriotoshi',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner grips the belt with both hands, lifts the other wrestler into the air and slams him down onto the clay.',
    watch: 'Red hoisted high, then dropped on his back in the middle of the ring.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue gets both hands on the belt' },
      { t: 0.48, text: 'Blue hoists Red into the air' },
      { t: 0.68, text: 'Blue tips Red over and drops him' },
      { t: 0.88, text: 'Red lands on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 13, lean: 14, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.4,  a: { x: -8, lean: 22, armN: [58, 40], armF: [44, 44], legN: [58, 86], legF: [-6, 56] },
                 b: { x: 13, lean: 8 } },
      { t: 0.55, a: { x: -6, lean: -12, head: -4, armN: [56, 70], armF: [42, 70], legN: [30, 40], legF: [-14, 26] },
                 b: { x: 12, lift: 12, lean: 10, head: 4, armN: [120, 30], armF: [105, 30], legN: [14, 30], legF: [-10, 34] }, ease: 'out' },
      { t: 0.68, a: { x: -4, lean: 4, armN: [70, 40], armF: [56, 40] },
                 b: { x: 14, lift: 12, rot: -35, lean: 14, legN: [40, 30], legF: [20, 40] } },
      { t: 0.8,  a: { x: -2, lean: 36, head: -16, armN: [70, 10], armF: [56, 14], legN: [50, 70], legF: [-18, 40] },
                 b: { x: 17, lift: 1, rot: -78, lean: 12, head: 10, armN: [60, 20], armF: [40, 30], legN: [60, 40], legF: [36, 50] }, ease: 'in' },
      { t: 0.88, a: { lean: 38 },
                 b: { x: 18, lift: 0, rot: -90, lean: 6, legN: [30, 30], legF: [14, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -6, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 18, rot: -90, lean: 2, head: 0, armN: [20, 10], armF: [10, 10], legN: [4, 8], legF: [-4, 14] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
