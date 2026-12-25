// Omata — far-thigh scoop. a (blue belt, starts left) wins; b (red belt) pulls one leg away from a scoop, so blue scoops the other thigh from the inside and tips him onto his back.
(function (root) {
  'use strict';
  const move = {
    id: 'omata',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.58, 1] },
    what: 'When the other wrestler pulls his near leg away, the winner scoops up his other thigh from the inside and tips him onto his back.',
    watch: 'Red pulling one leg back, and Blue switching to the other one.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.34, text: 'Blue reaches down for Red\'s near thigh' },
      { t: 0.47, text: 'Red pulls that leg back out of reach' },
      { t: 0.58, text: 'Blue scoops the other thigh from the inside' },
      { t: 0.88, text: 'Red tips onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.38, a: { x: -11, lean: 48, head: -30, armN: [86, 10], armF: [60, 30], legN: [50, 70], legF: [-20, 40] },
                 b: { x: 14, lean: 14, legN: [36, 40] } },
      { t: 0.48, a: { x: -8 },
                 b: { x: 16, lean: 10, legN: [-24, 20], legF: [40, 40] } },
      { t: 0.58, a: { x: -6, lean: 40, armN: [92, 24], legN: [44, 60] },
                 b: { x: 16, lean: -6, head: 4, armN: [100, 30], armF: [90, 30], legN: [-10, 16], legF: [80, 50] }, front: 'b' },
      { t: 0.72, a: { x: 1, lean: 42, armN: [100, 24], legN: [24, 40], legF: [-30, 24] },
                 b: { x: 22, rot: -36, legN: [0, 20], legF: [90, 40] }, ease: 'in' },
      { t: 0.87, a: { x: 7, lean: 38, armN: [70, 30], legN: [40, 56] },
                 b: { x: 29, rot: -80, armN: [120, 20], armF: [100, 20], legN: [30, 30], legF: [80, 40] }, ease: 'linear' },
      { t: 1,    a: { x: 8, lean: 12, head: -10, armN: [25, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 31, rot: -90, lean: 0, head: 8, armN: [110, 20], armF: [85, 25], legN: [20, 30], legF: [55, 50] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
