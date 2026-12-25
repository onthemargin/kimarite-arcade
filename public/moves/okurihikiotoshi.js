// Okurihikiotoshi — pull down from behind. a (blue belt, starts left) wins; b (red belt) is turned round and pulled over backwards from behind.
(function (root) {
  'use strict';
  const move = {
    id: 'okurihikiotoshi',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: 'The winner gets behind the other wrestler, grabs him and pulls him over backwards onto the clay.',
    watch: 'Blue stepping back and pulling, and Red toppling backwards.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue knocks Red\'s shoulder sideways' },
      { t: 0.36, text: 'Red is spun round. Blue is behind him' },
      { t: 0.58, text: 'Blue steps back and pulls him down' },
      { t: 0.88, text: 'Red lands on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -12, lean: 20, head: -14, armN: [95, 5], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 14, lean: 10, head: -4, armN: [50, 40], armF: [70, 30], legN: [24, 36], legF: [-10, 28] } },
      { t: 0.36, a: { x: -6, lean: 18, armN: [80, 10], armF: [70, 15], legN: [30, 50], legF: [-24, 30] },
                 b: { x: 16, lean: 0, head: 0, face: 1, armN: [20, 30], armF: [-10, 30], legN: [8, 18], legF: [-8, 18] } },
      { t: 0.5,  a: { x: 3, lean: 14, head: -12, armN: [105, 0], armF: [95, 5], legN: [40, 56], legF: [-18, 38] },
                 b: { x: 17, lean: 6, head: -6, armN: [50, 40], armF: [30, 40], legN: [20, 28], legF: [-10, 24] } },
      { t: 0.62, a: { x: -8, lean: 2, armN: [80, 30], armF: [70, 35], legN: [24, 36], legF: [-34, 26] },
                 b: { x: 14, rot: -14, lean: -14, head: 6, armN: [100, 30], armF: [80, 30], legN: [44, 20], legF: [24, 30] }, ease: 'in' },
      { t: 0.76, a: { x: -22, lean: 16, armN: [50, 30], armF: [40, 35], legN: [34, 46], legF: [-26, 30] },
                 b: { x: 12, rot: -52, lean: -8, armN: [110, 30], armF: [90, 30], legN: [64, 30], legF: [44, 40] }, ease: 'linear' },
      { t: 0.88, a: { x: -32, lean: 12, armN: [36, 24], armF: [26, 28], legN: [26, 36], legF: [-20, 28] },
                 b: { x: 10, rot: -86, lean: 0, head: 10, armN: [60, 20], armF: [40, 20], legN: [56, 30], legF: [36, 36] }, ease: 'linear' },
      { t: 1,    a: { x: -38, lean: 8, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 10, rot: -90, lean: 0, head: 6, armN: [30, 10], armF: [20, 10], legN: [24, 14], legF: [40, 40] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
