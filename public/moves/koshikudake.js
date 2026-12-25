// Koshikudake — collapse. a (blue belt, starts left) wins without attacking; b (red belt) loses his balance and falls on his backside untouched.
(function (root) {
  'use strict';
  const move = {
    id: 'koshikudake',
    result: 'down',
    seconds: 2.8,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner does nothing: the other wrestler\'s hips and legs give way on their own and he sits down on the clay untouched.',
    watch: 'The gap between them. Blue\'s hands are nowhere near Red when he falls.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'They lock up, then break apart' },
      { t: 0.5 , text: 'Red shifts his weight and his hips sag' },
      { t: 0.68, text: 'His legs give way with nobody touching him' },
      { t: 0.86, text: 'Red sits down on the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 26, head: -18, armN: [66, 26], armF: [52, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 24, head: -14, armN: [66, 26], armF: [52, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: -17, lean: 18, head: -12, armN: [50, 50], armF: [35, 55], legN: [36, 50], legF: [-12, 34] },
                 b: { x: 17, lean: 16, head: -10, armN: [50, 50], armF: [35, 55], legN: [34, 48], legF: [-14, 34] } },
      { t: 0.55, a: { lean: 16 },
                 b: { x: 18, lean: -6, head: 4, armN: [70, 50], armF: [60, 50], legN: [50, 70], legF: [10, 60] } },
      { t: 0.7,  a: { lean: 14, armN: [45, 45], armF: [30, 45] },
                 b: { x: 20, rot: -28, lean: -10, armN: [100, 30], armF: [90, 30], legN: [70, 100], legF: [30, 90] }, ease: 'in' },
      { t: 0.85, a: { lean: 12 },
                 b: { x: 22, rot: -42, lean: 2, armN: [-20, 20], armF: [60, 30], legN: [62, 50], legF: [46, 40] }, ease: 'linear' },
      { t: 1,    a: { x: -16, lean: 10, head: -8, armN: [30, 30], armF: [20, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 23, rot: -50, lean: 20, head: 0, armN: [-70, 0], armF: [20, 30], legN: [48, 14], legF: [40, 4] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
