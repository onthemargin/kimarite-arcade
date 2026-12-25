// Uchigake — inside leg trip. a (blue belt, starts left) wins; b (red belt) has his leg hooked from between his legs and goes over backwards.
(function (root) {
  'use strict';
  const move = {
    id: 'uchigake',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner slips a leg between the other wrestler\'s legs, hooks one from the inside and pulls it away so he falls on his back.',
    watch: 'Blue\'s foot going between Red\'s legs and hooking back.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.26, text: 'Red stands with his feet wide apart' },
      { t: 0.5, text: 'Blue slips a leg between Red\'s legs' },
      { t: 0.68, text: 'Blue hooks Red\'s leg away from the inside' },
      { t: 0.87, text: 'Red drops onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.4,  a: { x: -8, lean: 24, legN: [30, 50], legF: [-20, 30] },
                 b: { x: 15, lean: 8, legN: [40, 34], legF: [-30, 20] } },
      { t: 0.55, a: { x: -2, lean: 26, legN: [62, 46], legF: [-8, 24] },
                 b: { x: 16, lean: 2 }, front: 'b' },
      { t: 0.7,  a: { x: 1, lean: 38, legN: [40, 86], legF: [-22, 20] },
                 b: { x: 20, rot: -30, lean: -4, head: 6, armN: [110, 30], armF: [100, 30], legN: [78, 10], legF: [-14, 30] }, ease: 'in' },
      { t: 0.86, a: { x: 5, lean: 38, legN: [36, 56] },
                 b: { x: 27, rot: -78, armN: [120, 20], armF: [100, 20], legN: [70, 20], legF: [10, 40] }, ease: 'linear' },
      { t: 1,    a: { x: 6, lean: 12, head: -10, armN: [25, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 29, rot: -90, lean: 0, head: 8, armN: [110, 20], armF: [85, 25], legN: [55, 40], legF: [10, 20] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
