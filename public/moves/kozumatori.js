// Kozumatori — ankle pick. a (blue belt, starts left) wins; b (red belt) has his ankle picked up from the front and falls backwards.
(function (root) {
  'use strict';
  const move = {
    id: 'kozumatori',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner drops down, takes hold of the other wrestler\'s ankle from the front and lifts it so he falls over.',
    watch: 'Blue\'s hand right down at Red\'s ankle, not up at the thigh.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.28, text: 'Blue drops right down to the clay' },
      { t: 0.46, text: 'Blue takes Red\'s ankle in one hand' },
      { t: 0.64, text: 'Blue stands up, lifting the ankle' },
      { t: 0.88, text: 'Red tips onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -11, lean: 44, head: -28, armN: [80, 20], armF: [50, 40], legN: [50, 76], legF: [-14, 44] },
                 b: { x: 14, lean: 22, head: -10, armN: [60, 30], armF: [50, 30], legN: [40, 54], legF: [-16, 34] } },
      { t: 0.44, a: { x: -8, lean: 70, head: -40, armN: [80, 8], armF: [40, 50], legN: [60, 96], legF: [-10, 60] },
                 b: { lean: 20 }, front: 'a' },
      { t: 0.6,  a: { x: -6, lean: 50, head: -30, armN: [84, 30], legN: [52, 80], legF: [-12, 50] },
                 b: { x: 15, lean: 6, head: 0, armN: [110, 20], armF: [120, 20], legN: [60, 30], legF: [-4, 16] } },
      { t: 0.74, a: { x: -3, lean: 24, head: -14, armN: [86, 50], legN: [40, 56], legF: [-16, 36] },
                 b: { x: 18, rot: -34, lean: -4, head: 6, armN: [120, 20], armF: [130, 10], legN: [96, 10], legF: [2, 26] }, ease: 'in' },
      { t: 0.88, a: { x: -2, lean: 16, armN: [70, 30], armF: [40, 30] },
                 b: { x: 26, rot: -84, lean: 0, armN: [150, 10], armF: [160, 10], legN: [60, 10], legF: [10, 20] }, ease: 'linear' },
      { t: 1,    a: { lean: 12, head: -14, armN: [20, 20], armF: [10, 20], legN: [28, 38], legF: [-14, 24] },
                 b: { x: 28, rot: -90, lean: 2, head: 10, armN: [160, 10], armF: [165, 10], legN: [14, 10], legF: [4, 14] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
