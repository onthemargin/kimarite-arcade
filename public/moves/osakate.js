// Osakate — backward overarm twist. a (blue belt, starts left) wins; b (red belt) is twisted backwards over blue's overarm belt grip and dropped behind him.
(function (root) {
  'use strict';
  const move = {
    id: 'osakate',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: 'The winner reaches over the other wrestler\'s arm to grip the belt, then leans back and twists him around and down behind.',
    watch: 'Blue leaning backwards while holding the belt from over the top.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue reaches over the arm for the belt' },
      { t: 0.5,  text: 'Blue leans back and twists' },
      { t: 0.68, text: 'Red is spun around behind Blue' },
      { t: 0.87, text: 'Red drops onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 24, head: -16, armN: [96, -30], armF: [50, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 26, head: -14, armN: [60, 30], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: -11, lean: 14, armN: [92, -40] },
                 b: { x: 11, lean: 20 } },
      { t: 0.56, a: { x: -12, lean: -10, head: 4, armN: [104, -40], armF: [64, 40], legN: [34, 44], legF: [-24, 30] },
                 b: { x: 5, lean: 30, head: -14, legN: [24, 30], legF: [-10, 20] }, front: 'b' },
      { t: 0.7,  a: { x: -9, lean: -14, armN: [60, 20], armF: [40, 30], legN: [20, 30], legF: [-20, 24] },
                 b: { x: -13, lean: 2, head: 0, armN: [40, 30], armF: [30, 30], legN: [14, 24], legF: [-14, 20], face: 1 }, ease: 'linear' },
      { t: 0.85, a: { x: -3, lean: 0, head: -4, armN: [8, 30], armF: [0, 30], legN: [15, 25], legF: [-15, 20], face: -1 },
                 b: { x: -28, rot: -72, lean: -4, head: 6, armN: [50, 20], armF: [30, 20], legN: [50, 50], legF: [20, 30] }, ease: 'linear' },
      { t: 1,    a: { x: 1, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: -32, rot: -90, lean: 0, head: 4, armN: [20, 20], armF: [-10, 20], legN: [44, 62], legF: [10, 20] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
