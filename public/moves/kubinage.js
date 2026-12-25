// Kubinage — headlock throw. a (blue belt, starts left) wins; b (red belt) is thrown down by an arm wrapped around his neck.
(function (root) {
  'use strict';
  const move = {
    id: 'kubinage',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner wraps one arm around the other wrestler\'s neck, turns his body and twists him down by the head.',
    watch: 'Blue\'s arm hooked around Red\'s neck, and Red\'s head going down first.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue hooks an arm around Red\'s neck' },
      { t: 0.44, text: 'Blue turns with the head held tight' },
      { t: 0.66, text: 'Blue twists and drops his weight' },
      { t: 0.88, text: 'Red rolls onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 14, head: -6, armN: [128, -78], armF: [60, 30], legN: [40, 56], legF: [-16, 36] },
                 b: { x: 12, lean: 32, head: -22, armN: [62, 30], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -6, lean: 0, head: 0, armN: [172, -24], armF: [0, 30], legN: [8, 16], legF: [-8, 16], face: -1 },
                 b: { x: 11, lean: 42, head: -24 } },
      { t: 0.6,  a: { x: -2, lean: 34, head: -6, armN: [-60, 50], armF: [40, 60], legN: [36, 56], legF: [-24, 40] },
                 b: { x: 9, rot: 8, lean: 60, head: -26, armN: [72, 30], armF: [40, 30], legN: [26, 30], legF: [-30, 10] }, ease: 'out' },
      { t: 0.74, a: { x: -2, lean: 62, armN: [20, 40], armF: [40, 40], legN: [46, 66], legF: [-22, 46] },
                 b: { x: -6, rot: 124, lean: 50, head: -30, armN: [60, 30], legN: [44, 62], legF: [10, 40] }, ease: 'in' },
      { t: 0.88, a: { x: 0, lean: 76, armN: [52, 16], legN: [54, 74], legF: [-22, 52] },
                 b: { x: -21, rot: 244, lean: 18, head: -14, armN: [70, 20], armF: [50, 20], legN: [30, 40], legF: [0, 30] }, ease: 'linear' },
      { t: 1,    a: { x: 3, lean: 70, head: -20, armN: [48, 10], armF: [36, 30] },
                 b: { x: -25, rot: 270, lean: 0, head: -6, armN: [70, 10], armF: [40, 10], legN: [8, 14], legF: [-6, 12] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
