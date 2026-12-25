// Yoritaoshi — force out and down. a (blue belt, starts left) wins; b (red belt) is walked to the edge on the belt and crushed down backwards.
(function (root) {
  'use strict';
  const move = {
    id: 'yoritaoshi',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'Chest to chest with a grip on the belt, the winner walks the other wrestler to the edge and keeps driving until he collapses backwards.',
    watch: 'The belt grip, then Red folding backwards over the straw edge with Blue on top.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.2 , text: 'Blue gets both hands on the belt' },
      { t: 0.4 , text: 'Blue walks Red backwards' },
      { t: 0.62, text: 'Red braces on the straw edge, but Blue keeps coming' },
      { t: 0.88, text: 'Red collapses on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.36, a: { x: -3, legN: [20, 50], legF: [-30, 22] },
                 b: { x: 24, lean: 6, legN: [38, 40], legF: [0, 40] } },
      { t: 0.48, a: { x: 8, legN: [50, 68], legF: [-14, 42] },
                 b: { x: 35, lean: 2, legN: [18, 34], legF: [-26, 20] } },
      { t: 0.6,  a: { x: 17, lean: 32, legN: [20, 50], legF: [-30, 22] },
                 b: { x: 44, lean: -10, head: 6, armN: [104, 30], armF: [94, 30], legN: [36, 38], legF: [-4, 36] } },
      { t: 0.74, a: { x: 23, lean: 40, legN: [50, 68], legF: [-14, 42] },
                 b: { x: 48, rot: -36, lean: -14, armN: [120, 30], armF: [110, 30], legN: [46, 30], legF: [0, 40] }, ease: 'in' },
      { t: 0.88, a: { x: 28, lean: 48, armN: [66, 16], armF: [54, 22], legN: [36, 56], legF: [-28, 26] },
                 b: { x: 51, rot: -80, lean: -4, armN: [50, 20], armF: [70, 20], legN: [30, 30], legF: [10, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 29, lean: 44, head: -10, armN: [56, 16], armF: [44, 22], legN: [48, 66], legF: [-18, 40] },
                 b: { x: 52, rot: -90, lean: 0, head: 4, armN: [20, 10], armF: [40, 20], legN: [14, 16], legF: [2, 8] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
