// Nichōnage — leg-block body drop. a (blue belt, starts left) wins; b (red belt) is thrown backwards over a leg planted behind his knee.
(function (root) {
  'use strict';
  const move = {
    id: 'nichonage',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner stretches one leg across the outside of the other wrestler\'s knee and throws him over that blocking leg.',
    watch: 'Blue\'s straight leg planted behind Red\'s knee like a tripwire.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue gets a grip and steps in close' },
      { t: 0.46, text: 'Blue stretches a leg behind Red\'s knee' },
      { t: 0.66, text: 'Blue twists Red over the blocking leg' },
      { t: 0.88, text: 'Red lands on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 22, head: -14, armN: [82, 20], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 14, head: -6, armN: [86, 24], armF: [70, 30], legN: [34, 46], legF: [-16, 30] } },
      { t: 0.44, a: { x: -3, lean: 16, legN: [24, 34], legF: [-20, 26] },
                 b: { x: 18, lean: 6, legN: [22, 30], legF: [-10, 24] } },
      { t: 0.6,  a: { x: 5, lean: 22, head: -12, armN: [86, 10], armF: [72, 20], legN: [56, 2], legF: [-6, 60] },
                 b: { x: 20, lean: -8, head: 0, armN: [84, 30], armF: [72, 30], legN: [10, 16], legF: [-6, 12] } },
      { t: 0.74, a: { x: 6, lean: 36, armN: [74, 0], armF: [60, 10] },
                 b: { x: 25, rot: -42, lean: -8, head: 6, armN: [104, 10], armF: [90, 10], legN: [34, 10], legF: [54, 20] }, ease: 'in' },
      { t: 0.88, a: { x: 7, lean: 40, armN: [60, 0], armF: [50, 10], legN: [44, 20], legF: [-8, 44] },
                 b: { x: 31, rot: -88, lean: 0, head: 10, armN: [124, 0], armF: [100, 0], legN: [44, 20], legF: [72, 30] }, ease: 'linear' },
      { t: 1,    a: { x: 7, lean: 16, head: -14, armN: [30, 20], armF: [20, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 32, rot: -90, head: 4, armN: [64, 10], armF: [84, 10], legN: [10, 10], legF: [26, 30] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
