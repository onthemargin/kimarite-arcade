// Waridashi — upper-arm force-out. a (blue belt, starts left) wins; b (red belt) is pushed out by a straight arm on his upper arm.
(function (root) {
  'use strict';
  const move = {
    id: 'waridashi',
    result: 'out',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: "The winner holds the belt with one hand, plants the other hand on the other wrestler's upper arm, and shoves him out of the ring.",
    watch: "Blue's one stiff, straight arm pressed on Red's upper arm while the other hand holds the belt.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue takes the belt with one hand' },
      { t: 0.44, text: "Blue's other hand pins Red's upper arm" },
      { t: 0.7, text: 'Blue drives forward, arm locked straight' },
      { t: 0.93, text: 'Red is forced out. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [70, 40], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 16, head: -6, armN: [80, 30], armF: [70, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.38, a: { x: -12, lean: 24, armN: [118, 30], armF: [56, 16] },
                 b: { x: 17, lean: 6, armN: [130, 40], legN: [36, 44], legF: [-6, 36] } },
      { t: 0.5,  a: { x: -8, lean: 26, head: -16, armN: [128, 0], armF: [62, 6], legN: [50, 68], legF: [-14, 42] },
                 b: { x: 23, lean: -8, head: 4, armN: [150, 50], armF: [60, 40], legN: [20, 34], legF: [-24, 22] } },
      { t: 0.64, a: { x: 4, legN: [20, 50], legF: [-30, 22] },
                 b: { x: 35, lean: -10, legN: [36, 38], legF: [-4, 40] } },
      { t: 0.78, a: { x: 15, legN: [50, 68], legF: [-14, 42] },
                 b: { x: 46, lean: -14, legN: [20, 30], legF: [-26, 18] } },
      { t: 0.86, a: { x: 20, legN: [20, 50], legF: [-30, 22] },
                 b: { x: 51, lean: -16, head: 8, legN: [30, 34], legF: [-10, 30] }, ease: 'linear' },
      { t: 0.93, a: { x: 26, lean: 32, legN: [46, 64], legF: [-18, 40] },
                 b: { x: 59, lean: -8, armN: [100, 40], legN: [10, 26], legF: [-30, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 28, lean: 14, head: -6, armN: [40, 30], armF: [25, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 67, lean: 4, head: -4, armN: [20, 20], armF: [10, 20], legN: [14, 22], legF: [-12, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
