// Tasukizori — reverse backward drop. a (blue belt, starts left) wins; holding b (red belt) by one arm and the inside of a thigh, he ducks under and drops him behind.
(function (root) {
  'use strict';
  const move = {
    id: 'tasukizori',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: "The winner holds one of the other wrestler's arms, ducks under it, grabs inside his thigh and bends backwards to tip him over.",
    watch: "One hand holding Red's arm up, the other hand inside Red's thigh.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue catches Red\'s arm at the elbow' },
      { t: 0.4, text: 'Blue ducks under it and grabs the thigh' },
      { t: 0.58, text: 'Blue lifts and bends backwards' },
      { t: 0.92, text: 'Red is tipped over behind him. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 20, head: -12, armN: [128, 20], armF: [60, 30], legN: [44, 62], legF: [-16, 38] },
                 b: { x: 12, lean: 28, head: -12, armN: [100, 0], armF: [50, 40], legN: [42, 58], legF: [-16, 36] } },
      { t: 0.42, a: { x: -2, lean: 46, head: -24, armN: [150, 20], armF: [84, 4], legN: [52, 78], legF: [-4, 52] },
                 b: { x: 12, lean: 34, armN: [106, -10], legN: [34, 44], legF: [-10, 30] } },
      { t: 0.56, a: { x: 2, lean: 24, head: -14, armN: [160, 24], armF: [80, 10], legN: [40, 58], legF: [-6, 40] },
                 b: { x: 8, lift: 9, rot: 34, lean: 30, legN: [70, 40], legF: [10, 30] } },
      { t: 0.7,  a: { x: 0, lean: -22, head: 6, armN: [170, 30], armF: [110, 20], legN: [40, 56], legF: [6, 44] },
                 b: { x: -8, lift: 18, rot: 110, lean: 20, legN: [60, 40], legF: [10, 30] }, ease: 'linear' },
      { t: 0.84, a: { lean: -34, armN: [190, 20], armF: [140, 20] },
                 b: { x: -26, lift: 5, rot: 200, lean: 10 }, ease: 'linear' },
      { t: 0.92, a: { lean: -30 },
                 b: { x: -33, lift: 0, rot: 258, lean: 4 }, ease: 'linear' },
      { t: 1,    a: { x: 0, lean: -14, head: 0, armN: [60, 30], armF: [30, 30], legN: [30, 44], legF: [-4, 30] },
                 b: { x: -35, rot: 270, lean: 0, head: 0, armN: [150, 10], armF: [20, 30], legN: [20, 30], legF: [0, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
