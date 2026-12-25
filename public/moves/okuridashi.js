// Okuridashi — push out from behind. a (blue belt, starts left) wins; b (red belt) is turned round and pushed out from behind.
(function (root) {
  'use strict';
  const move = {
    id: 'okuridashi',
    result: 'out',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: 'The winner gets behind the other wrestler and pushes him in the back until he runs out of the ring.',
    watch: 'Red facing away from Blue, with Blue\'s hands on his back.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue knocks Red\'s shoulder sideways' },
      { t: 0.36, text: 'Red is spun round. Blue is behind him' },
      { t: 0.6, text: 'Blue pushes him in the back' },
      { t: 0.9, text: 'Red is run out of the ring. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -12, lean: 20, head: -14, armN: [95, 5], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 14, lean: 10, head: -4, armN: [50, 40], armF: [70, 30], legN: [24, 36], legF: [-10, 28] } },
      { t: 0.36, a: { x: -6, lean: 18, armN: [80, 10], armF: [70, 15], legN: [30, 50], legF: [-24, 30] },
                 b: { x: 16, lean: 0, head: 0, face: 1, armN: [20, 30], armF: [-10, 30], legN: [8, 18], legF: [-8, 18] } },
      { t: 0.5,  a: { x: -1, lean: 28, head: -18, armN: [85, 5], armF: [75, 10], legN: [48, 66], legF: [-18, 40] },
                 b: { x: 18, lean: 14, head: -10, armN: [50, 40], armF: [30, 40], legN: [30, 40], legF: [-14, 30] } },
      { t: 0.64, a: { x: 10, legN: [20, 50], legF: [-30, 22] },
                 b: { x: 30, lean: 22, legN: [-10, 30], legF: [34, 44] } },
      { t: 0.78, a: { x: 22, legN: [50, 68], legF: [-14, 42] },
                 b: { x: 43, lean: 28, armN: [80, 30], armF: [60, 30], legN: [40, 50], legF: [-20, 30] } },
      { t: 0.9,  a: { x: 31, lean: 34, armN: [95, 0], armF: [85, 5], legN: [30, 50], legF: [-28, 24] },
                 b: { x: 57, lean: 30, armN: [90, 30], armF: [70, 30], legN: [-16, 30], legF: [40, 40] }, ease: 'linear' },
      { t: 1,    a: { x: 34, lean: 12, head: -6, armN: [40, 30], armF: [25, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 67, lean: 10, head: -6, armN: [25, 20], armF: [10, 20], legN: [16, 24], legF: [-10, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
