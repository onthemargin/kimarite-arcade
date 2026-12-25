// Tsukaminage — lifting throw. a (blue belt, starts left) wins; b (red belt) is picked up by the belt and thrown down.
(function (root) {
  'use strict';
  const move = {
    id: 'tsukaminage',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner reaches over to grab the back of the belt, hoists the other wrestler clean off the ground and throws him down.',
    watch: 'Red in the air with both feet off the clay, held up by his belt.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue reaches over Red\'s back for the belt' },
      { t: 0.42, text: 'Blue squats to lift' },
      { t: 0.6,  text: 'Red is hoisted off his feet' },
      { t: 0.9,  text: 'Blue throws him down. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 20, head: -10, armN: [112, -52], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 12, lean: 34, head: -16, armN: [62, 30], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -11, lean: 14, armN: [106, -62], armF: [80, -10], legN: [54, 78], legF: [-18, 50] },
                 b: { x: 11, lean: 50, head: -20, legN: [40, 50], legF: [-20, 30] } },
      { t: 0.6,  a: { x: -12, lean: -12, head: 0, armN: [122, -30], armF: [104, -10], legN: [24, 30], legF: [-16, 22] },
                 b: { x: 8, lift: 15, rot: 55, lean: 25, head: -10, armN: [60, 20], armF: [40, 30], legN: [30, 50], legF: [0, 40] }, ease: 'out' },
      { t: 0.74, a: { x: -22, lean: 6, armN: [84, -10], armF: [72, 0], legN: [20, 36], legF: [-30, 24] },
                 b: { x: 6, lift: 10, rot: 74, lean: 10, armN: [140, 10], armF: [120, 10], legN: [10, 30], legF: [-20, 20] } },
      { t: 0.88, a: { x: -34, lean: 30, armN: [50, 10], armF: [40, 10] },
                 b: { x: 6, lift: 0, rot: 88, lean: 4, head: -20, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'in' },
      { t: 1,    a: { x: -40, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 6, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
