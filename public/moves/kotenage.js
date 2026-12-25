// Kotenage — arm-lock throw. a (blue belt, starts left) wins; b (red belt) has his arm clamped and is swung over by it.
(function (root) {
  'use strict';
  const move = {
    id: 'kotenage',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner clamps his arm over the other wrestler\'s arm, with no grip on the belt, and swings him down by that trapped arm.',
    watch: 'Blue\'s arm wrapped over Red\'s arm at the elbow. No hand on the belt.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue wraps his arm over Red\'s arm' },
      { t: 0.44, text: 'Red\'s arm is locked at the elbow' },
      { t: 0.64, text: 'Blue turns and swings Red past him' },
      { t: 0.88, text: 'Red tumbles onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 18, head: -8, armN: [118, -78], armF: [50, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 24, head: -12, armN: [88, 8], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -11, lean: 10, armN: [108, -86], legN: [36, 50], legF: [-22, 34] },
                 b: { x: 12, lean: 32, armN: [98, 0] } },
      { t: 0.6,  a: { x: -12, lean: 0, head: -2, armN: [92, -76], armF: [30, 40], legN: [20, 34], legF: [-28, 24] },
                 b: { x: 5, lean: 50, head: -20, armN: [112, 0], armF: [30, 40], legN: [56, 60], legF: [-30, 16] }, front: 'b', ease: 'in' },
      { t: 0.74, a: { x: -8, lean: 0, head: 0, armN: [10, 30], armF: [0, 30], legN: [8, 16], legF: [-8, 16], face: -1 },
                 b: { x: -12, rot: 62, lean: 34, armN: [130, 10], armF: [110, 20], legN: [30, 70], legF: [-50, 10] }, ease: 'linear' },
      { t: 0.88, a: { x: -4, lean: 14, armN: [50, 10], armF: [30, 30], legN: [22, 30], legF: [-14, 24] },
                 b: { x: -28, rot: 190, lean: 36, head: -24, armN: [60, 30], armF: [40, 30], legN: [64, 80], legF: [44, 70] }, ease: 'linear' },
      { t: 1,    a: { x: -2, lean: 10, head: -14, armN: [24, 20], armF: [14, 20] },
                 b: { x: -38, rot: 270, lean: 0, head: -6, armN: [80, 10], armF: [50, 10], legN: [10, 20], legF: [-5, 10] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
