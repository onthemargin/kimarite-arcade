// Kubihineri — head twist. a (blue belt, starts left) wins; b (red belt) is twisted down by a hand around his neck while his arm is held.
(function (root) {
  'use strict';
  const move = {
    id: 'kubihineri',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner wraps one hand around the other wrestler\'s neck, holds his arm with the other hand, and twists him down by the head.',
    watch: 'Blue\'s hand high on the back of Red\'s neck, pulling the head down and round.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue grabs Red\'s arm with one hand' },
      { t: 0.42, text: 'Blue\'s other hand wraps around the neck' },
      { t: 0.64, text: 'Blue twists the head down and round' },
      { t: 0.86, text: 'Red follows his head down. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 20, head: -14, armN: [80, 30], armF: [76, 40], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 26, head: -14, armN: [84, 16], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: -12, lean: 14, head: -8, armN: [124, 24], armF: [72, 46] },
                 b: { x: 12, lean: 30, head: -4 } },
      { t: 0.55, a: { x: -13, lean: 12, armN: [112, 44], legN: [36, 50], legF: [-26, 30] },
                 b: { x: 10, lean: 42, head: 10, legN: [50, 60], legF: [-24, 20] }, front: 'b' },
      { t: 0.7,  a: { x: -17, lean: 26, head: -14, armN: [70, 50], armF: [50, 50], legN: [40, 56], legF: [-30, 30] },
                 b: { x: 11, rot: 34, lean: 44, head: 24, armN: [110, 10], armF: [100, 20], legN: [30, 70], legF: [-50, 10] }, ease: 'in' },
      { t: 0.85, a: { x: -21, lean: 38, armN: [40, 30], armF: [34, 30] },
                 b: { x: 15, rot: 84, lean: 10, head: 10, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -25, lean: 12, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 16, rot: 90, lean: 4, head: -10, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
