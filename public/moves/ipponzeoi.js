// Ipponzeoi — one-arm shoulder throw. a (blue belt, starts left) wins; b (red belt) is pulled over the shoulder by one arm.
(function (root) {
  'use strict';
  const move = {
    id: 'ipponzeoi',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner grabs one of the other wrestler\'s arms with both hands, turns his back and pulls him right over his shoulder.',
    watch: 'Blue turning his back, then Red flying over Blue\'s shoulder.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue grabs Red\'s arm with both hands' },
      { t: 0.44, text: 'Blue spins round under the arm' },
      { t: 0.66, text: 'Red is pulled over Blue\'s shoulder' },
      { t: 0.86, text: 'Red lands on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 20, head: -10, armN: [105, 10], armF: [95, 20], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 22, head: -10, armN: [84, 6], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -2, lean: 0, head: 0, armN: [172, 10], armF: [180, -10], legN: [8, 16], legF: [-8, 16], face: -1 },
                 b: { x: 12, lean: 28, armN: [100, 0] } },
      { t: 0.6,  a: { x: 0, lean: 46, head: -10, armN: [50, 115], armF: [40, 115], legN: [52, 84], legF: [-6, 52] },
                 b: { x: 11, rot: 10, lean: 46, head: -16, armN: [104, 0], armF: [30, 40], legN: [14, 16], legF: [-22, 10] }, ease: 'out' },
      { t: 0.74, a: { x: 0, lean: 72, armN: [60, 70], armF: [50, 70], legN: [34, 44], legF: [-10, 30] },
                 b: { x: -6, lift: 11, rot: 150, lean: 20, armN: [120, 0], legN: [10, 30], legF: [-24, 20] }, front: 'b', ease: 'in' },
      { t: 0.86, a: { x: 2, lean: 62, armN: [55, 30], armF: [45, 30] },
                 b: { x: -28, lift: 0, rot: 262, lean: 4, head: -10, armN: [70, 20], armF: [50, 20], legN: [24, 30], legF: [-10, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 4, lean: 30, head: -14, armN: [30, 20], armF: [20, 20], legN: [22, 32], legF: [-12, 24] },
                 b: { x: -30, rot: 270, lean: 0, head: -6, armN: [70, 10], armF: [40, 10], legN: [6, 10], legF: [-6, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
