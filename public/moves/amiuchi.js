// Amiuchi — fisherman's throw. a (blue belt, starts left) wins; b (red belt) is hauled by one arm past blue and thrown down behind him.
(function (root) {
  'use strict';
  const move = {
    id: 'amiuchi',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner hugs one of the other wrestler\'s arms with both hands and swings him past and down behind, like casting a fishing net.',
    watch: 'Both of Blue\'s hands on one arm, and Blue turning to throw backwards.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue catches Red\'s arm with both hands' },
      { t: 0.5,  text: 'Blue hugs the arm and starts to turn' },
      { t: 0.68, text: 'Red is swung past Blue' },
      { t: 0.86, text: 'Red lands behind Blue. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 22, head: -14, armN: [98, 20], armF: [88, 26], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 28, head: -14, armN: [96, 6], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: -12, lean: 24, armN: [86, 52], armF: [76, 58] },
                 b: { x: 11, lean: 32, armN: [100, 4] } },
      { t: 0.55, a: { x: -15, lean: 8, head: -6, armN: [70, 60], armF: [60, 64], legN: [22, 36], legF: [-36, 26] },
                 b: { x: 6, lean: 44, head: -20, armN: [104, 0], legN: [56, 60], legF: [-28, 16] }, front: 'b' },
      { t: 0.7,  a: { x: -10, lean: 0, head: -4, armN: [6, 30], armF: [0, 30], legN: [15, 25], legF: [-15, 20], face: -1 },
                 b: { x: -8, rot: 36, lean: 40, armN: [120, 10], armF: [100, 20], legN: [30, 70], legF: [-50, 10] }, ease: 'linear' },
      { t: 0.85, a: { x: -2, lean: 18, head: -14, armN: [56, 16], armF: [44, 20], legN: [34, 44], legF: [-18, 30] },
                 b: { x: -28, rot: 84, lean: 10, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: 3, lean: 8, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: -31, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
