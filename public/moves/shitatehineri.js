// Shitatehineri — underarm twist. a (blue belt, starts left) wins; b (red belt) is pulled down onto a knee and hand.
(function (root) {
  'use strict';
  const move = {
    id: 'shitatehineri',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner grips the belt with an arm under the other wrestler\'s arm and drags him down to that side until he touches the clay.',
    watch: 'Blue\'s arm tucked underneath, pulling the belt down until Red\'s knee lands.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue slips an arm under for the belt' },
      { t: 0.48, text: 'Blue drops his hips and pulls' },
      { t: 0.68, text: 'Red buckles on that side' },
      { t: 0.86, text: 'Red\'s knee and hand touch. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 16, head: -8, armN: [94, 26], armF: [80, 30], legN: [32, 46], legF: [-18, 32] } },
      { t: 0.46, a: { x: -12, lean: 36, armN: [56, 30], legN: [56, 82], legF: [-28, 46] },
                 b: { x: 13, lean: 24, legN: [40, 56] } },
      { t: 0.6,  a: { x: -13, lean: 42, head: -26, armN: [44, 40], armF: [70, 36], legN: [60, 88], legF: [-32, 48] },
                 b: { x: 11, lean: 42, head: -16, armN: [96, 10], armF: [70, 30], legN: [60, 86], legF: [-24, 22] }, front: 'b' },
      { t: 0.74, a: { x: -16, lean: 44, armN: [34, 44] },
                 b: { x: 10, rot: 20, lean: 34, armN: [110, 0], armF: [90, 20], legN: [72, 134], legF: [-36, 16] }, ease: 'in' },
      { t: 0.86, a: { x: -20, lean: 36, armN: [36, 30], armF: [50, 30], legN: [44, 60], legF: [-22, 36] },
                 b: { x: 10, rot: 34, lean: 30, head: -24, armN: [124, -6], armF: [112, 0], legN: [84, 158], legF: [-44, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -24, lean: 16, head: -14, armN: [26, 20], armF: [12, 20], legN: [28, 38], legF: [-14, 24] },
                 b: { x: 10, rot: 38, lean: 30, head: -30, armN: [128, -8], armF: [116, 0], legN: [86, 162], legF: [-46, 40] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
