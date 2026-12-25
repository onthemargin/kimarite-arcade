// Hikkake — arm-grab pull-past. a (blue belt, starts left) wins; b (red belt) is pulled past him by one arm and runs out of the ring.
(function (root) {
  'use strict';
  const move = {
    id: 'hikkake',
    result: 'out',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: "The winner catches the other wrestler's outstretched arm in both hands, steps aside and pulls him past and out of the ring.",
    watch: "Both of Blue's hands on one arm, and Red running past him.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Red thrusts an arm at Blue\'s chest' },
      { t: 0.4, text: 'Blue grabs the arm with both hands' },
      { t: 0.58, text: 'Blue steps aside and pulls Red past' },
      { t: 0.92, text: 'Red stumbles out of the ring. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 12, head: -8, armN: [86, 14], armF: [74, 20], legN: [36, 50], legF: [-16, 34] },
                 b: { x: 12, lean: 28, head: -14, armN: [94, 4], armF: [40, 60], legN: [44, 62], legF: [-18, 38] } },
      { t: 0.4,  a: { x: -10, lean: 6, armN: [70, 30], armF: [60, 34], legN: [24, 36], legF: [-22, 28] },
                 b: { x: 6, lean: 38, armN: [100, 0], legN: [54, 60], legF: [-28, 18] }, front: 'a' },
      { t: 0.5,  a: { x: -8, lean: 2, head: -4, armN: [56, 44], armF: [46, 46], legN: [16, 28], legF: [-16, 26] },
                 b: { x: -1, lean: 46, head: -20, armN: [104, 0], armF: [50, 40], legN: [30, 56], legF: [-40, 12] } },
      { t: 0.58, a: { x: -6, lean: 0, head: 0, armN: [20, 20], armF: [14, 20], legN: [10, 20], legF: [-10, 20], face: -1 },
                 b: { x: -14, lean: 48, armN: [80, 10], legN: [56, 60], legF: [-28, 18] }, ease: 'linear' },
      { t: 0.7,  a: { x: -8, lean: 16, head: -10, armN: [78, 6], armF: [68, 8], legN: [36, 48], legF: [-16, 32] },
                 b: { x: -30, lean: 44, armN: [60, 30], armF: [40, 40], legN: [28, 56], legF: [-40, 12] }, ease: 'linear' },
      { t: 0.82, a: { x: -9, lean: 10, armN: [44, 20], armF: [32, 24] },
                 b: { x: -45, lean: 34, legN: [54, 58], legF: [-26, 18] }, ease: 'linear' },
      { t: 0.92, a: { x: -9, lean: 8 },
                 b: { x: -58, lean: 20, armN: [50, 30], armF: [36, 30], legN: [24, 40], legF: [-30, 14] }, ease: 'linear' },
      { t: 1,    a: { x: -9, lean: 8, head: -8, armN: [22, 20], armF: [10, 20], legN: [24, 34], legF: [-12, 24] },
                 b: { x: -65, lean: 6, head: -4, armN: [20, 20], armF: [10, 20], legN: [14, 22], legF: [-12, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
