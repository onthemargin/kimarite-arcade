// Sokubiotoshi — neck chop down. a (blue belt, starts left) wins; b (red belt) is struck down on the back of the neck.
(function (root) {
  'use strict';
  const move = {
    id: 'sokubiotoshi',
    result: 'down',
    seconds: 2.8,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: "The winner chops his hand down on the back of the other wrestler's neck, knocking him forward onto the clay.",
    watch: "Blue's raised arm coming down on the back of Red's neck. No belt grip at all.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Red drives in low, head down' },
      { t: 0.44, text: 'Blue raises his arm high' },
      { t: 0.6, text: "Blue chops down on Red's neck" },
      { t: 0.86, text: 'Red drops to the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.28, a: { x: -15, lean: 12, head: -8, armN: [80, 40], armF: [70, 20], legN: [36, 50], legF: [-18, 34] },
                 b: { x: 10, lean: 50, head: -22, armN: [60, 40], armF: [50, 40], legN: [50, 66], legF: [-22, 30] } },
      { t: 0.4,  a: { x: -17, lean: 4, armN: [150, 30], armF: [64, 20] },
                 b: { x: 8, lean: 56, head: -26 } },
      { t: 0.5,  a: { x: -18, lean: -4, head: -6, armN: [178, 24], legN: [30, 40], legF: [-20, 30] },
                 b: { x: 7, lean: 58 } },
      { t: 0.6,  a: { x: -19, lean: 26, head: -18, armN: [66, 6], armF: [40, 40], legN: [40, 56], legF: [-20, 36] },
                 b: { x: 7, rot: 14, lean: 58, head: -32, armN: [90, 20], armF: [80, 20], legN: [50, 70], legF: [-30, 20] }, ease: 'in' },
      { t: 0.74, a: { x: -24, lean: 30, armN: [50, 6] },
                 b: { x: 8, rot: 52, lean: 34, armN: [120, 20], armF: [105, 20], legN: [30, 60], legF: [-40, 14] }, ease: 'linear' },
      { t: 0.86, a: { x: -30, lean: 16, armN: [36, 16] },
                 b: { x: 9, rot: 86, lean: 8, head: -28, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -33, lean: 8, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 9, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
