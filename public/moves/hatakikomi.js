// Hatakikomi — slap down. a (blue belt, starts left) wins; b (red belt) charges, is slapped on the back and falls forward.
(function (root) {
  'use strict';
  const move = {
    id: 'hatakikomi',
    result: 'down',
    seconds: 2.6,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.52, 1] },
    what: "The winner steps back out of the way of a charge and slaps the other wrestler's shoulders down so he falls forward.",
    watch: "Blue hopping back, then both hands coming down on Red's back.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.26, text: 'Red pushes forward, head down' },
      { t: 0.4, text: 'Blue hops back and raises his hands' },
      { t: 0.56, text: 'Blue slaps down on Red\'s shoulders' },
      { t: 0.84, text: 'Red falls on his front. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -14, lean: 16, head: -10, armN: [105, 10], armF: [95, 10], legN: [40, 56], legF: [-16, 36] },
                 b: { x: 12, lean: 40, head: -20, armN: [70, 30], armF: [60, 30], legN: [46, 66], legF: [-20, 36] } },
      { t: 0.4,  a: { x: -27, lean: 4, head: -4, armN: [150, 10], armF: [135, 10], legN: [20, 34], legF: [-26, 24] },
                 b: { x: 8, lean: 54, armN: [80, 20], armF: [70, 20], legN: [56, 60], legF: [-30, 16] }, ease: 'out' },
      { t: 0.52, a: { x: -30, lean: 18, armN: [88, -6], armF: [78, -6] },
                 b: { x: 4, rot: 8, lean: 62, head: -24, legN: [50, 70], legF: [-40, 10] } },
      { t: 0.68, a: { x: -38, lean: 22, armN: [60, 0], armF: [50, 0], legN: [24, 36], legF: [-24, 24] },
                 b: { x: 2, rot: 50, lean: 30, armN: [120, 10], armF: [110, 10], legN: [30, 60], legF: [-50, 10] }, ease: 'linear' },
      { t: 0.84, a: { x: -44, lean: 10, armN: [40, 10], armF: [30, 10] },
                 b: { x: 1, rot: 86, lean: 6, head: -28, armN: [150, 10], armF: [135, 15], legN: [6, 20], legF: [-20, 28] }, ease: 'linear' },
      { t: 1,    a: { x: -48, lean: 8, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 0, rot: 90, lean: 4, head: -20, armN: [150, 20], armF: [130, 20], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
