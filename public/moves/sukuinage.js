// Sukuinage — beltless scoop throw. a (blue belt, starts left) wins; b (red belt) is scooped over by an arm under his armpit.
(function (root) {
  'use strict';
  const move = {
    id: 'sukuinage',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'Without touching the belt, the winner hooks an arm under the other wrestler\'s armpit and scoops him over onto his back.',
    watch: 'Blue\'s arm under Red\'s armpit, sweeping upward. No belt grip at all.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue slides an arm under Red\'s armpit' },
      { t: 0.44, text: 'Blue steps in deep, hand on Red\'s back' },
      { t: 0.62, text: 'Blue scoops upward and turns' },
      { t: 0.88, text: 'Red is tipped onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 16, head: -10, armN: [90, 34], armF: [50, 30], legN: [40, 56], legF: [-16, 36] },
                 b: { x: 13, lean: 20, head: -8, armN: [104, -10], armF: [56, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -7, lean: 10, armN: [98, 40], legN: [32, 42], legF: [-22, 30] },
                 b: { x: 14, lean: 10, head: 0, armN: [118, -10], legN: [26, 34], legF: [-12, 24] } },
      { t: 0.6,  a: { x: -5, lean: -6, head: 0, armN: [122, 30], armF: [50, 40], legN: [18, 24], legF: [-24, 20] },
                 b: { x: 12, lean: -2, head: 4, armN: [136, 0], armF: [70, 20], legN: [10, 10], legF: [-10, 10] } },
      { t: 0.67, a: { x: -3, lean: -8, armN: [146, 10] },
                 b: { x: 2, lean: 0, head: 0, armN: [172, 0], armF: [-10, 30], legN: [8, 16], legF: [-8, 16], face: 1 }, front: 'b', ease: 'linear' },
      { t: 0.86, a: { x: 6, lean: 0, head: 0, armN: [174, 0], armF: [0, 30], legN: [8, 16], legF: [-8, 16], face: -1 },
                 b: { x: -20, rot: -84, lean: 0, head: 8, armN: [124, 0], armF: [92, 10], legN: [34, 20], legF: [62, 40] }, ease: 'linear' },
      { t: 1,    a: { x: 10, lean: 12, head: -14, armN: [60, 20], armF: [16, 20], legN: [22, 30], legF: [-12, 24] },
                 b: { x: -22, rot: -90, head: 4, armN: [70, 10], armF: [50, 10], legN: [6, 10], legF: [22, 30] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
