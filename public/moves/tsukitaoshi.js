// Tsukitaoshi — thrust down. a (blue belt, starts left) wins; b (red belt) is knocked over onto his back by an open-hand thrust.
(function (root) {
  'use strict';
  const move = {
    id: 'tsukitaoshi',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner hits the other wrestler\'s chest with open-hand thrusts, and one hard thrust knocks him flat on his back.',
    watch: 'No grip at all: one thrust lands and Red goes over backwards.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue thrusts with one hand, then the other' },
      { t: 0.5 , text: 'A hard thrust catches Red high on the chest' },
      { t: 0.68, text: 'Red topples over backwards' },
      { t: 0.86, text: 'Red lands on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -15, lean: 30, armN: [60, 60], armF: [40, 70] },
                 b: { x: 15, lean: 30, armN: [60, 60], armF: [40, 70] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 24, armN: [104, 4], armF: [30, 100], legN: [20, 50], legF: [-30, 22] },
                 b: { x: 20, lean: 6, head: -4, armN: [70, 60], armF: [50, 60], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.4,  a: { x: -7, armN: [30, 100], armF: [104, 4], legN: [50, 68], legF: [-14, 42] },
                 b: { x: 27, lean: 0, legN: [38, 40], legF: [0, 40] } },
      { t: 0.55, a: { x: -1, lean: 30, armN: [116, 4], armF: [30, 100], legN: [20, 50], legF: [-30, 22] },
                 b: { x: 33, lean: -20, head: 8, armN: [110, 30], armF: [100, 30], legN: [44, 30], legF: [-10, 30] } },
      { t: 0.7,  a: { x: 2, lean: 34, armN: [112, 4], armF: [80, 30] },
                 b: { x: 37, rot: -36, lean: -12, legN: [52, 30], legF: [0, 40] }, ease: 'in' },
      { t: 0.85, a: { x: 2, lean: 22, armN: [70, 20], armF: [50, 30], legN: [36, 50], legF: [-20, 30] },
                 b: { x: 41, rot: -82, lean: -4, armN: [50, 20], armF: [70, 20], legN: [30, 30], legF: [10, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 1, lean: 10, head: -14, armN: [30, 25], armF: [18, 25], legN: [28, 40], legF: [-12, 26] },
                 b: { x: 42, rot: -90, lean: 0, head: 4, armN: [20, 10], armF: [40, 20], legN: [12, 14], legF: [0, 6] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
