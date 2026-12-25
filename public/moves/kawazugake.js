// Kawazugake — tangled-leg back drop. a (blue belt, starts left) wins; standing beside b (red belt), he tangles a leg and drops backwards with him.
(function (root) {
  'use strict';
  const move = {
    id: 'kawazugake',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'Side by side, the winner wraps a leg around the other wrestler\'s leg, holds his neck and falls backwards so he lands first.',
    watch: 'Blue\'s leg wound around Red\'s leg as both of them tip over backwards.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.26, text: 'Blue slips round to stand beside Red' },
      { t: 0.5,  text: 'Blue winds a leg around Red\'s leg' },
      { t: 0.68, text: 'Blue hugs the neck and leans back' },
      { t: 0.88, text: 'Red hits the clay first. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -11, lean: 20, head: -14, armN: [90, 10], armF: [60, 30], legN: [44, 64], legF: [-14, 38] },
                 b: { x: 13, lean: 22, head: -12, armN: [70, 30], armF: [56, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: 3, face: -1, lean: 6, head: -6, armN: [-96, -30], armF: [-70, -20], legN: [6, 20], legF: [-12, 28] },
                 b: { x: 15, lean: 10, head: -4, armN: [80, 30], armF: [70, 30], legN: [34, 40], legF: [-10, 28] }, front: 'a' },
      { t: 0.6,  a: { x: 4, lean: -8, head: 0, armN: [-104, -36], legN: [-22, 44], legF: [4, 16] },
                 b: { x: 15, lean: -6, head: 6, armN: [100, 30], armF: [110, 20], legN: [44, 50], legF: [-6, 20] } },
      { t: 0.74, a: { x: 8, rot: -30, lean: -6, legN: [-10, 50], legF: [-26, 6] },
                 b: { x: 19, rot: -44, lean: -6, armN: [120, 20], armF: [130, 10], legN: [60, 50], legF: [-10, 30] }, ease: 'in' },
      { t: 0.86, a: { x: 12, rot: -58, lean: -4, legN: [10, 60], legF: [-50, 4] },
                 b: { x: 25, rot: -88, lean: 0, armN: [150, 10], armF: [160, 10], legN: [40, 30], legF: [10, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 15, rot: -74, lean: 14, head: -10, armN: [-40, -30], armF: [50, 40], legN: [20, 50], legF: [-10, 50] },
                 b: { x: 28, rot: -90, lean: 2, head: 10, armN: [160, 10], armF: [165, 10], legN: [14, 10], legF: [4, 14] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
