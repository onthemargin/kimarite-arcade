// Sototasukizori — outer reverse backward drop. a (blue belt, starts left) wins; he reaches over b's (red belt) arm to lift a thigh from outside and falls back to tip him over.
(function (root) {
  'use strict';
  const move = {
    id: 'sototasukizori',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: "The winner traps one arm, reaches over it to lift the other wrestler's thigh from the outside and bends back to tip him over.",
    watch: "Blue standing tall, his arm reaching over Red's arm down to the thigh.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue wraps up one of Red\'s arms' },
      { t: 0.4, text: 'Blue reaches over it and grabs the thigh' },
      { t: 0.58, text: 'Blue lifts the leg and bends backwards' },
      { t: 0.9, text: 'Red tips over onto the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 16, head: -10, armN: [70, 60], armF: [56, 40], legN: [40, 56], legF: [-16, 36] },
                 b: { x: 12, lean: 24, head: -12, armN: [66, 30], armF: [50, 40], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: -9, lean: 26, armN: [58, 6], armF: [50, 60] },
                 b: { x: 12, lean: 18, legN: [44, 50] } },
      { t: 0.55, a: { x: -8, lean: 8, head: -4, armN: [70, 20], armF: [50, 70], legN: [34, 46], legF: [-12, 30] },
                 b: { x: 10, lift: 4, rot: 10, lean: 16, head: -6, legN: [96, 60], legF: [-4, 14] }, front: 'b' },
      { t: 0.68, a: { x: -8, lean: -18, head: 6, armN: [96, 20], legN: [40, 54], legF: [4, 42] },
                 b: { x: 2, lift: 12, rot: 40, lean: 20, legN: [100, 60], legF: [10, 20] }, ease: 'in' },
      { t: 0.8,  a: { lean: -32, armN: [120, 20] },
                 b: { x: -18, lift: 12, rot: 80, lean: 14, armN: [110, 30], armF: [90, 30] }, ease: 'linear' },
      { t: 0.9,  a: { lean: -30 },
                 b: { x: -36, lift: 0, rot: 98, lean: 4, legN: [30, 30], legF: [-10, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -8, lean: -12, head: 0, armN: [40, 30], armF: [26, 30], legN: [30, 44], legF: [-4, 30] },
                 b: { x: -38, rot: 96, lean: 0, head: -16, armN: [110, 40], armF: [90, 40], legN: [10, 16], legF: [-10, 20] }, front: 'a', ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
