// Uwatenage — overarm throw. a (blue belt, starts left) wins; b (red belt) is turned and thrown down.
(function (root) {
  'use strict';
  const move = {
    id: 'uwatenage',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner reaches over the other wrestler\'s arm to grab the belt, then turns and tips him over onto the clay.',
    watch: 'Blue\'s arm going over the top, then the sudden turn.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue reaches over the arm for the belt' },
      { t: 0.46, text: 'Blue steps back and turns' },
      { t: 0.66, text: 'Red is pulled off balance' },
      { t: 0.86, text: 'Red hits the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 24, head: -16, armN: [96, -30], armF: [50, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 26, head: -14, armN: [60, 30], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -13, lean: 26, armN: [84, -44] },
                 b: { x: 13, lean: 30 } },
      { t: 0.58, a: { x: -24, lean: 8, head: -4, armN: [58, 10], armF: [40, 50], legN: [24, 40], legF: [-34, 26] },
                 b: { x: 8, lean: 48, head: -20, armN: [40, 40], armF: [30, 40], legN: [56, 60], legF: [-30, 16] }, front: 'b', ease: 'in' },
      { t: 0.72, a: { x: -34, lean: 0, armN: [44, 20], armF: [30, 40], legN: [20, 30], legF: [-30, 24] },
                 b: { x: 4, rot: 38, lean: 40, armN: [110, 20], armF: [100, 20], legN: [30, 70], legF: [-50, 10] }, ease: 'linear' },
      { t: 0.86, a: { x: -42, lean: 6, armN: [34, 16] },
                 b: { x: 2, rot: 84, lean: 10, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -45, lean: 8, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 1, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
