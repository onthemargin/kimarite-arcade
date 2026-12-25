// Sotokomata — outer thigh scoop. a (blue belt, starts left) wins; b (red belt) is pulled into a step, then has that thigh scooped up from the outside and is tipped onto his back.
(function (root) {
  'use strict';
  const move = {
    id: 'sotokomata',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'After pulling the other wrestler into a step, the winner grabs that thigh from the outside, lifts it and tips him onto his back.',
    watch: 'Red\'s big step forward, and Blue\'s hand under the outside of that thigh.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.32, text: 'Blue pulls and Red steps forward' },
      { t: 0.48, text: 'Blue grabs the outside of Red\'s front thigh' },
      { t: 0.62, text: 'Blue lifts the leg high' },
      { t: 0.88, text: 'Red goes over onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.38, a: { x: -19, lean: 14, head: -10, armN: [60, 40], armF: [50, 40], legN: [20, 36], legF: [-30, 26] },
                 b: { x: 7, lean: 34, head: -16, armN: [70, 30], armF: [60, 30], legN: [52, 50], legF: [-32, 20] } },
      { t: 0.5,  a: { x: -22, lean: 50, head: -30, armN: [78, 12], armF: [70, 30], legN: [48, 70], legF: [-20, 40] },
                 b: { x: 7, lean: 24 }, front: 'a' },
      { t: 0.6,  a: { x: -23, lean: 42, head: -24, armN: [80, 30] },
                 b: { x: 8, lean: -6, head: 4, armN: [100, 30], armF: [90, 30], legN: [82, 44], legF: [-6, 16] } },
      { t: 0.74, a: { x: -14, lean: 30, armN: [104, 30], legN: [26, 40], legF: [-28, 24] },
                 b: { x: 15, rot: -40, legN: [96, 36], legF: [10, 20] }, ease: 'in' },
      { t: 0.87, a: { x: -4, lean: 34, armN: [80, 30], legN: [40, 56] },
                 b: { x: 23, rot: -80, armN: [120, 20], armF: [100, 20], legN: [80, 40], legF: [30, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -3, lean: 12, head: -10, armN: [25, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 25, rot: -90, lean: 0, head: 8, armN: [110, 20], armF: [85, 25], legN: [55, 50], legF: [20, 30] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
