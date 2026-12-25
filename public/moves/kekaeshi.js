// Kekaeshi — foot sweep. a (blue belt, starts left) wins; b (red belt) has his front foot kicked away from the inside and is pulled down forwards.
(function (root) {
  'use strict';
  const move = {
    id: 'kekaeshi',
    result: 'down',
    seconds: 2.8,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner kicks the inside of the other wrestler\'s front foot out from under him and pulls him forwards onto the clay.',
    watch: 'Blue\'s foot flicking Red\'s front foot away just as Blue pulls.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.26, text: 'They grapple; Red leans in hard' },
      { t: 0.5,  text: 'Blue kicks the inside of Red\'s front foot' },
      { t: 0.68, text: 'Blue pulls as the foot slides away' },
      { t: 0.88, text: 'Red falls on his front. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 22, head: -14, armN: [90, 10], armF: [60, 30], legN: [44, 62], legF: [-14, 38] },
                 b: { x: 13, lean: 28, head: -14, armN: [64, 30], armF: [52, 30], legN: [44, 58], legF: [-16, 36] } },
      { t: 0.44, a: { x: -17, lean: 14, armN: [100, 0], armF: [80, 20], legN: [30, 44], legF: [-20, 30] },
                 b: { x: 11, lean: 36, head: -18, legN: [50, 56], legF: [-22, 24] } },
      { t: 0.6,  a: { x: -17, lean: 6, head: -8, armN: [104, -10], armF: [84, 10], legN: [60, 8], legF: [-20, 46] },
                 b: { x: 10, lean: 40 }, front: 'a', ease: 'in' },
      { t: 0.74, a: { x: -24, lean: 16, armN: [60, 10], armF: [50, 20], legN: [36, 30], legF: [-24, 30] },
                 b: { x: 9, rot: 36, lean: 36, head: -20, armN: [110, 20], armF: [100, 20], legN: [-10, 30], legF: [-40, 14] }, ease: 'linear' },
      { t: 0.88, a: { x: -38, lean: 8, armN: [36, 16], armF: [30, 30], legN: [24, 36], legF: [-20, 26] },
                 b: { x: 11, rot: 84, lean: 8, head: -28, armN: [150, 10], armF: [130, 20], legN: [4, 20], legF: [-20, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -42, lean: 8, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 12, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
