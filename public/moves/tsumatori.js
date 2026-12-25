// Tsumatori — rear toe pick. a (blue belt, starts left) wins; b (red belt) stumbles past, and blue picks up his trailing foot from behind so he falls face down.
(function (root) {
  'use strict';
  const move = {
    id: 'tsumatori',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.58, 1] },
    what: 'As the other wrestler stumbles past, the winner grabs the toes of his trailing foot from behind and lifts, so he falls flat on his front.',
    watch: 'Red facing away, and Blue\'s hand lifting his back foot.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.3, text: 'Blue steps aside and Red stumbles past' },
      { t: 0.5, text: 'Blue bends and grabs Red\'s trailing foot' },
      { t: 0.64, text: 'Blue lifts the foot up behind Red' },
      { t: 0.86, text: 'Red falls flat on his front. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.36, a: { x: -18, lean: 10, head: -10, armN: [60, 30], armF: [46, 30], legN: [22, 36], legF: [-22, 30] },
                 b: { x: 8, lean: 0, head: 0, armN: [30, 30], armF: [20, 30], legN: [14, 28], legF: [-14, 28], face: 1 } },
      { t: 0.48, a: { x: -16, lean: 50, head: -30, armN: [74, 10], armF: [60, 20], legN: [50, 70], legF: [-20, 40] },
                 b: { x: 16, lean: 40, head: -20, armN: [70, 30], armF: [60, 30], legN: [50, 50], legF: [-40, 30] } },
      { t: 0.58, a: { x: -15, lean: 40, armN: [78, 20] },
                 b: { x: 19, lean: 48, legN: [44, 44], legF: [-50, 70] }, front: 'a' },
      { t: 0.72, a: { x: -11, lean: 20, head: -16, armN: [96, 20], legN: [36, 50], legF: [-18, 32] },
                 b: { x: 25, rot: 40, lean: 30, armN: [110, 20], armF: [100, 20], legN: [30, 40], legF: [-60, 40] }, ease: 'in' },
      { t: 0.86, a: { x: -8, lean: 22, armN: [70, 20] },
                 b: { x: 31, rot: 84, lean: 6, head: -24, armN: [150, 10], armF: [130, 20], legN: [0, 10], legF: [-30, 40] }, ease: 'linear' },
      { t: 1,    a: { x: -7, lean: 12, head: -10, armN: [25, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 33, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
