// Katasukashi — under-shoulder swing. a (blue belt, starts left) wins; b (red belt) is swung forward and down by an arm hooked under his armpit and a hand on his shoulder.
(function (root) {
  'use strict';
  const move = {
    id: 'katasukashi',
    result: 'down',
    seconds: 2.8,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.52, 1] },
    what: 'The winner hooks an arm under the other wrestler\'s armpit, puts his other hand on the shoulder, and steps back to swing him down.',
    watch: 'One hand under the armpit, the other pressing down on top of the shoulder.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue hooks an arm under Red\'s armpit' },
      { t: 0.44, text: 'Blue\'s other hand presses on the shoulder' },
      { t: 0.64, text: 'Blue steps back and swings Red forward' },
      { t: 0.86, text: 'Red drops to hands and knees. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 24, head: -16, armN: [64, 76], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 28, head: -14, armN: [80, 20], armF: [60, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.4,  a: { x: -13, lean: 22, armN: [66, 84], armF: [112, -30] },
                 b: { x: 12, lean: 32 } },
      { t: 0.52, a: { x: -17, lean: 18, armN: [62, 80], armF: [106, -44], legN: [30, 44], legF: [-30, 26] },
                 b: { x: 10, lean: 42, head: -18, legN: [50, 60], legF: [-24, 20] } },
      { t: 0.68, a: { x: -30, lean: 26, head: -14, armN: [50, 50], armF: [80, -30], legN: [24, 40], legF: [-36, 26] },
                 b: { x: 4, lean: 64, head: -24, armN: [100, 10], armF: [90, 10], legN: [60, 80], legF: [-36, 20] }, ease: 'in' },
      { t: 0.84, a: { x: -40, lean: 24, armN: [44, 30], armF: [50, 0], legN: [26, 40], legF: [-20, 30] },
                 b: { x: 1, lean: 80, head: -30, armN: [110, 0], armF: [106, 0], legN: [10, 100], legF: [4, 96] }, ease: 'linear' },
      { t: 1,    a: { x: -44, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 0, lean: 82, head: -40, armN: [112, 0], armF: [106, 0], legN: [10, 100], legF: [4, 96] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
