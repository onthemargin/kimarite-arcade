// Tsukihiza — knee touch. a (blue belt, starts left) wins without attacking; b (red belt) stumbles and drops to one knee.
(function (root) {
  'use strict';
  const move = {
    id: 'tsukihiza',
    result: 'down',
    seconds: 2.8,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner does nothing: the other wrestler stumbles on his own and one knee touches the clay, which is enough to lose.',
    watch: 'Red\'s knee. It only has to touch the clay once.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'They lock up, then break apart' },
      { t: 0.5 , text: 'Red steps in to attack again' },
      { t: 0.68, text: 'His leg buckles with nobody touching him' },
      { t: 0.86, text: 'Red\'s knee touches the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 26, head: -18, armN: [66, 26], armF: [52, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 24, head: -14, armN: [66, 26], armF: [52, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: -25, lean: 18, head: -12, armN: [50, 50], armF: [35, 55], legN: [36, 50], legF: [-12, 34] },
                 b: { x: 19, lean: 16, head: -10, armN: [50, 50], armF: [35, 55], legN: [34, 48], legF: [-14, 34] } },
      { t: 0.55, a: { lean: 16 },
                 b: { x: 14, lean: 30, head: -16, armN: [80, 30], armF: [65, 35], legN: [-24, 30], legF: [60, 50] } },
      { t: 0.7,  a: { lean: 14, armN: [45, 45], armF: [30, 45] },
                 b: { x: 11, lean: 34, armN: [60, 40], armF: [76, 40], legN: [-6, 70], legF: [72, 80] }, ease: 'in' },
      { t: 0.85, a: { lean: 12 },
                 b: { x: 10, lean: 24, head: -20, armN: [40, 30], armF: [70, 40], legN: [6, 119], legF: [78, 72] }, ease: 'linear' },
      { t: 1,    a: { x: -25, lean: 10, head: -8, armN: [30, 30], armF: [20, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 10, lean: 16, head: -24, armN: [30, 40], armF: [60, 50], legN: [4, 119], legF: [78, 72] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
