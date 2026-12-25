// Yobimodoshi — pull-in and slam. a (blue belt, starts left) wins; b (red belt) is yanked in, then thrown back down.
(function (root) {
  'use strict';
  const move = {
    id: 'yobimodoshi',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: 'The winner yanks the other wrestler in close, then as he resists drives his arms forward and slams him down on his back.',
    watch: "The pull toward Blue, then the instant reversal: Blue's arms shooting out.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: "Blue gets his arms inside, under Red's" },
      { t: 0.42, text: 'Blue pulls Red in tight' },
      { t: 0.62, text: 'Blue reverses and thrusts him away' },
      { t: 0.88, text: 'Red lands on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 26, head: -18, armN: [70, 30], armF: [56, 34], legN: [46, 66], legF: [-18, 40] },
                 b: { x: 13, lean: 22, head: -10, armN: [96, 20], armF: [84, 24], legN: [36, 50], legF: [-18, 32] } },
      { t: 0.38, a: { x: -14, lean: 14, armN: [60, 60], armF: [46, 64], legN: [36, 50], legF: [-22, 34] },
                 b: { x: 9, lean: 28, legN: [44, 56], legF: [-10, 36] } },
      { t: 0.5,  a: { x: -19, lean: -8, head: -2, armN: [40, 95], armF: [26, 100], legN: [30, 40], legF: [-26, 40] },
                 b: { x: 0, lift: 2, lean: 30, head: -6, armN: [110, 30], armF: [100, 30], legN: [30, 30], legF: [0, 30] }, ease: 'in' },
      { t: 0.62, a: { x: -12, lean: 30, head: -18, armN: [110, 10], armF: [96, 14], legN: [56, 66], legF: [-26, 30] },
                 b: { x: 10, lift: 2, rot: -22, lean: 4, head: 6, armN: [130, 30], armF: [120, 30], legN: [40, 30], legF: [10, 30] }, ease: 'out' },
      { t: 0.76, a: { x: -4, lean: 40, armN: [124, 0], armF: [110, 4], legN: [50, 60], legF: [-30, 26] },
                 b: { x: 20, lift: 0, rot: -62, lean: 6, armN: [100, 30], armF: [80, 30], legN: [60, 40], legF: [34, 50] }, ease: 'linear' },
      { t: 0.88, a: { x: 0, lean: 36, armN: [100, 10], armF: [86, 10] },
                 b: { x: 25, rot: -90, lean: 4, legN: [30, 30], legF: [14, 30] }, ease: 'linear' },
      { t: 1,    a: { x: 1, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 26, rot: -90, lean: 2, head: 0, armN: [20, 10], armF: [10, 10], legN: [4, 8], legF: [-4, 14] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
