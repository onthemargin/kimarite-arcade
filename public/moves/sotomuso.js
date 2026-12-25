// Sotomusō — outer-thigh prop twist. a (blue belt, starts left) wins; b (red belt) is twisted over a hand blocking the outside of his thigh.
(function (root) {
  'use strict';
  const move = {
    id: 'sotomuso',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner reaches across to block the outside of the other wrestler\'s far thigh with one hand, then twists him over that blocked leg.',
    watch: 'Blue\'s hand dropping low to the outside of Red\'s thigh, so the leg cannot step.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'They lock up chest to chest' },
      { t: 0.44, text: 'Blue reaches down outside Red\'s far thigh' },
      { t: 0.64, text: 'Leg blocked, Blue twists Red\'s arm across' },
      { t: 0.88, text: 'Red topples over the leg. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 26, head: -16, armN: [62, 22], armF: [70, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 22, head: -12, armN: [80, 28], armF: [66, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -9, lean: 40, head: -24, armN: [48, 6], armF: [84, 30], legN: [54, 76], legF: [-28, 44] },
                 b: { x: 13, lean: 24 }, front: 'a' },
      { t: 0.6,  a: { x: -7, lean: 46, head: -28, armN: [58, 4], armF: [96, 40], legN: [58, 82], legF: [-32, 46] },
                 b: { x: 12, lean: 38, head: -18, armN: [70, 20], armF: [60, 30], legN: [34, 30], legF: [-22, 24] } },
      { t: 0.74, a: { x: -16, lean: 40, armN: [50, 10], armF: [70, 44], legN: [40, 56], legF: [-30, 34] },
                 b: { x: 10, rot: 38, lean: 38, armN: [110, 20], armF: [90, 20], legN: [20, 30], legF: [-50, 10] }, ease: 'in' },
      { t: 0.88, a: { x: -30, lean: 30, armN: [44, 16], armF: [44, 30], legN: [30, 40], legF: [-28, 26] },
                 b: { x: 8, rot: 84, lean: 10, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -34, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 8, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
