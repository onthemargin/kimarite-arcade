// Tsukite — hand touch. a (blue belt, starts left) wins without attacking; b (red belt) overbalances and puts a hand on the clay.
(function (root) {
  'use strict';
  const move = {
    id: 'tsukite',
    result: 'down',
    seconds: 2.8,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner does nothing: the other wrestler overbalances on his own and puts a hand down on the clay, which is enough to lose.',
    watch: 'Red\'s leading hand. One touch on the clay ends it.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'They lock up, then break apart' },
      { t: 0.5 , text: 'Red lunges forward and reaches too far' },
      { t: 0.68, text: 'He tips forward with nobody touching him' },
      { t: 0.86, text: 'Red\'s hand touches the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 26, head: -18, armN: [66, 26], armF: [52, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 24, head: -14, armN: [66, 26], armF: [52, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: -27, lean: 18, head: -12, armN: [50, 50], armF: [35, 55], legN: [36, 50], legF: [-12, 34] },
                 b: { x: 21, lean: 16, head: -10, armN: [50, 50], armF: [35, 55], legN: [34, 48], legF: [-14, 34] } },
      { t: 0.55, a: { lean: 16 },
                 b: { x: 19, lean: 44, head: -20, armN: [96, 16], armF: [70, 30], legN: [56, 50], legF: [-24, 26] } },
      { t: 0.7,  a: { lean: 14, armN: [45, 45], armF: [30, 45] },
                 b: { x: 18, lean: 66, armN: [80, 8], armF: [60, 40], legN: [58, 70], legF: [-30, 28] }, ease: 'in' },
      { t: 0.85, a: { lean: 12 },
                 b: { x: 18, lean: 86, head: -30, armN: [88, 0], armF: [50, 60], legN: [60, 84], legF: [-34, 40] }, ease: 'linear' },
      { t: 1,    a: { x: -27, lean: 10, head: -8, armN: [30, 30], armF: [20, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 18, lean: 86, head: -34, armN: [88, 0], armF: [40, 70], legN: [60, 84], legF: [-34, 40] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
