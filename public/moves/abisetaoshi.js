// Abisetaoshi — backward force-down. a (blue belt, starts left) wins; b (red belt) buckles backwards under blue's weight in the middle of the ring.
(function (root) {
  'use strict';
  const move = {
    id: 'abisetaoshi',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: 'Locked chest to chest, the winner leans his whole weight on top of the other wrestler until his knees give way and he falls on his back.',
    watch: 'Blue rising up and leaning over the top; Red bending backwards where he stands.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'They lock up chest to chest' },
      { t: 0.42, text: 'Blue rises up and leans over Red' },
      { t: 0.6 , text: 'Red bends backwards under the weight' },
      { t: 0.86, text: 'Red is crushed onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 26, head: -18, armN: [70, 25], armF: [56, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 20, head: -10, armN: [80, 30], armF: [70, 30], legN: [36, 50], legF: [-16, 34] } },
      { t: 0.42, a: { x: -8, lean: 38, head: -16, armN: [84, 20], armF: [72, 24], legN: [30, 40], legF: [-24, 24] },
                 b: { x: 14, lean: 2, head: 0, legN: [40, 60], legF: [-6, 44] } },
      { t: 0.56, a: { x: -3, lean: 48, head: -20, armN: [92, 16], armF: [80, 20], legN: [36, 44], legF: [-30, 20] },
                 b: { x: 15, lean: -26, head: 10, armN: [110, 30], armF: [100, 30], legN: [58, 84], legF: [14, 70] } },
      { t: 0.72, a: { x: 1, lean: 58 },
                 b: { x: 17, rot: -40, lean: -20, legN: [70, 90], legF: [30, 80] }, ease: 'in' },
      { t: 0.86, a: { x: 3, lean: 64, head: -10, armN: [70, 20], armF: [60, 20] },
                 b: { x: 19, rot: -82, lean: -6, armN: [50, 20], armF: [70, 20], legN: [40, 50], legF: [20, 40] }, ease: 'linear' },
      { t: 1,    a: { x: 2, lean: 54, armN: [56, 16], armF: [46, 20], legN: [44, 60], legF: [-20, 36] },
                 b: { x: 20, rot: -90, lean: 0, head: 4, armN: [30, 10], armF: [50, 20], legN: [30, 40], legF: [14, 24] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
