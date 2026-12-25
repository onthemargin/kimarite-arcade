// Makiotoshi — beltless twist-down. a (blue belt, starts left) wins; b (red belt) is twisted down by an arm wrapped around his body, with no belt grip.
(function (root) {
  'use strict';
  const move = {
    id: 'makiotoshi',
    result: 'down',
    seconds: 2.8,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: 'Without touching the belt, the winner wraps an arm around the other wrestler\'s body and twists him over as he comes forward.',
    watch: 'Blue\'s arm around Red\'s ribs, not on the belt, and Red\'s own rush tipping him.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Red rushes in, pushing hard' },
      { t: 0.4,  text: 'Blue wraps an arm around Red\'s body' },
      { t: 0.6,  text: 'Blue turns and twists Red over' },
      { t: 0.84, text: 'Red rolls onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -17, lean: 12, head: -8, armN: [70, 40], armF: [60, 40], legN: [36, 40], legF: [-4, 40] },
                 b: { x: 8, lean: 34, head: -16, armN: [80, 20], armF: [70, 24], legN: [20, 50], legF: [-30, 22] } },
      { t: 0.38, a: { x: -20, lean: 14, armN: [88, 34], armF: [50, 50], legN: [30, 44], legF: [-26, 24] },
                 b: { x: 2, lean: 30, legN: [48, 66], legF: [-14, 40] } },
      { t: 0.5,  a: { x: -18, lean: 22, head: -14, armN: [84, 50], armF: [46, 56], legN: [44, 60], legF: [-24, 34] },
                 b: { x: 2, lean: 22, rot: -4, head: -4, armN: [70, 30], armF: [60, 30], legN: [30, 44], legF: [-16, 30] } },
      { t: 0.66, a: { x: -13, lean: 34, armN: [70, 40], armF: [44, 46] },
                 b: { x: 7, rot: -40, lean: 10, head: 4, armN: [60, 30], armF: [40, 30], legN: [50, 70], legF: [10, 50] }, ease: 'in' },
      { t: 0.84, a: { x: -11, lean: 38, armN: [46, 24], armF: [30, 30] },
                 b: { x: 13, rot: -82, lean: 2, armN: [50, 20], armF: [20, 20], legN: [50, 60], legF: [20, 40] }, ease: 'linear' },
      { t: 1,    a: { x: -14, lean: 12, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 15, rot: -90, lean: 0, head: 4, armN: [20, 20], armF: [-10, 20], legN: [44, 62], legF: [10, 20] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
