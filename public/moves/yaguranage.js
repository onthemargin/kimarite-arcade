// Yaguranage — inner-thigh lift throw. a (blue belt, starts left) wins; b (red belt) is lifted on the thigh and swung down.
(function (root) {
  'use strict';
  const move = {
    id: 'yaguranage',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'Holding the belt with both hands, the winner lifts the other wrestler on his raised thigh and swings him round and down.',
    watch: 'Blue\'s knee coming up between Red\'s legs, and Red riding up on the thigh.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue gets both hands on the belt' },
      { t: 0.42, text: 'Blue sinks his hips and steps in' },
      { t: 0.6,  text: 'Blue lifts Red on his raised thigh' },
      { t: 0.9,  text: 'Red is swung onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 14, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.44, a: { x: -8, lean: 20, legN: [54, 78], legF: [-18, 50] },
                 b: { x: 15, lean: 8, legN: [24, 30], legF: [-22, 24] } },
      { t: 0.6,  a: { x: -4, lean: -8, head: -4, armN: [72, 40], armF: [60, 40], legN: [82, 86], legF: [0, 14] },
                 b: { x: 13, lift: 9, rot: 6, lean: 16, armN: [92, 30], armF: [80, 30], legN: [28, 20], legF: [-28, 20] }, ease: 'out' },
      { t: 0.74, a: { x: -5, lean: -14, armN: [92, 40], armF: [80, 40], legN: [96, 80] },
                 b: { x: 5, lift: 12, rot: 0, lean: 0, head: 0, armN: [14, 30], armF: [-10, 30], legN: [30, 30], legF: [-30, 30], face: 1 } },
      { t: 0.88, a: { x: 6, lean: 0, head: 0, armN: [0, 30], armF: [0, 30], legN: [8, 16], legF: [-8, 16], face: -1 },
                 b: { x: -18, lift: 0, rot: -82, head: 8, armN: [110, 0], armF: [76, 10], legN: [24, 20], legF: [52, 30] }, ease: 'in' },
      { t: 1,    a: { x: 9, lean: 14, head: -14, armN: [24, 20], armF: [14, 20], legN: [22, 30], legF: [-12, 24] },
                 b: { x: -20, rot: -90, head: 4, armN: [70, 10], armF: [50, 10], legN: [6, 10], legF: [22, 30] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
