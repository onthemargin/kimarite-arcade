// Oshitaoshi — push down. a (blue belt, starts left) wins; b (red belt) is pushed backwards until he falls on his back.
(function (root) {
  'use strict';
  const move = {
    id: 'oshitaoshi',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: 'The winner plants both hands on the other wrestler\'s chest, keeps them there, and pushes until he falls over backwards.',
    watch: 'Blue\'s hands stay on Red\'s chest the whole time, never on the belt.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.2 , text: 'Blue plants both hands on Red\'s chest' },
      { t: 0.4 , text: 'Blue keeps pushing and Red goes backwards' },
      { t: 0.62, text: 'Red is bent back and losing his feet' },
      { t: 0.86, text: 'Red falls on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -14, lean: 32, armN: [80, 40], armF: [70, 40] },
                 b: { x: 14, lean: 32, armN: [60, 50], armF: [45, 55] }, ease: 'in' },
      { t: 0.24, a: { x: -11, lean: 30, head: -18, armN: [100, 25], armF: [92, 25], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 8, head: -4, armN: [60, 70], armF: [50, 70], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.4,  a: { x: -1, legN: [20, 50], legF: [-30, 22] },
                 b: { x: 24, lean: 2, legN: [38, 40], legF: [0, 40] } },
      { t: 0.56, a: { x: 10, lean: 32, armN: [108, 12], armF: [100, 12], legN: [50, 68], legF: [-14, 42] },
                 b: { x: 36, lean: -12, head: 6, armN: [100, 40], armF: [90, 40], legN: [18, 34], legF: [-14, 24] } },
      { t: 0.7,  a: { x: 16, lean: 36, armN: [112, 4], armF: [106, 4], legN: [20, 50], legF: [-30, 22] },
                 b: { x: 41, rot: -32, lean: -14, armN: [120, 30], armF: [110, 30], legN: [46, 30], legF: [-4, 40] }, ease: 'in' },
      { t: 0.85, a: { x: 18, lean: 30, armN: [90, 10], armF: [80, 10] },
                 b: { x: 45, rot: -80, lean: -4, armN: [50, 20], armF: [70, 20], legN: [30, 30], legF: [10, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 17, lean: 12, head: -14, armN: [34, 25], armF: [22, 25], legN: [28, 40], legF: [-12, 26] },
                 b: { x: 46, rot: -90, lean: 0, head: 4, armN: [20, 10], armF: [40, 20], legN: [12, 14], legF: [0, 6] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
