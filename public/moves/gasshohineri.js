// Gasshohineri — clasped-hands twist. a (blue belt, starts left) wins; b (red belt) is twisted down with both of blue's hands clasped behind his back.
(function (root) {
  'use strict';
  const move = {
    id: 'gasshohineri',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: 'The winner throws both arms around the other wrestler, clasps his hands together behind his back, and twists him over.',
    watch: 'Both of Blue\'s arms wrapped right around Red, hands locked behind his back.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue throws both arms around Red' },
      { t: 0.46, text: 'Blue clasps his hands behind Red\'s back' },
      { t: 0.66, text: 'Blue squeezes and twists Red over' },
      { t: 0.87, text: 'Red is dumped on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 20, head: -14, armN: [92, 10], armF: [84, 14], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 12, lean: 22, head: -12, armN: [70, 40], armF: [60, 40], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: -9, lean: 12, armN: [90, 24], armF: [84, 28], legN: [36, 50], legF: [-20, 34] },
                 b: { x: 9, lean: 10, head: -4, armN: [100, 30], armF: [90, 30], legN: [30, 40], legF: [-14, 28] } },
      { t: 0.56, a: { x: -8, lean: 16, head: -16, armN: [88, 30], armF: [82, 34], legN: [44, 60], legF: [-24, 36] },
                 b: { x: 9, lean: 2, rot: -6, head: 2, armN: [110, 30], armF: [100, 30], legN: [24, 30], legF: [-10, 20] } },
      { t: 0.72, a: { x: -3, lean: 38, armN: [78, 24], armF: [70, 28], legN: [50, 66], legF: [-28, 30] },
                 b: { x: 14, rot: -44, lean: 4, head: 6, armN: [120, 20], armF: [100, 20], legN: [50, 70], legF: [10, 50] }, ease: 'in' },
      { t: 0.87, a: { x: 0, lean: 50, head: -20, armN: [60, 14], armF: [52, 18] },
                 b: { x: 20, rot: -84, lean: 0, armN: [60, 20], armF: [30, 20], legN: [50, 60], legF: [20, 40] }, ease: 'linear' },
      { t: 1,    a: { x: -3, lean: 16, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 22, rot: -90, lean: 0, head: 4, armN: [20, 20], armF: [-10, 20], legN: [44, 62], legF: [10, 20] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
