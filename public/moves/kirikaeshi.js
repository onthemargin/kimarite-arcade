// Kirikaeshi — backward knee trip. a (blue belt, starts left) wins; b (red belt) is twisted backwards over the leg planted behind his knee.
(function (root) {
  'use strict';
  const move = {
    id: 'kirikaeshi',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'Holding the belt, the winner plants a leg behind the other wrestler\'s knee and twists him backwards over it.',
    watch: 'Blue\'s leg stepping in deep behind Red\'s knee before the twist.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue takes hold of the belt' },
      { t: 0.46, text: 'Blue steps a leg in behind Red\'s knee' },
      { t: 0.66, text: 'Blue twists Red backwards over the leg' },
      { t: 0.88, text: 'Red lands on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 24, head: -16, armN: [66, 24], armF: [50, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 20, head: -10, armN: [80, 28], armF: [70, 30], legN: [40, 54], legF: [-16, 34] } },
      { t: 0.44, a: { x: -5, lean: 18, legN: [36, 34], legF: [-28, 30] },
                 b: { x: 15, lean: 10, legN: [34, 44], legF: [-10, 28] }, front: 'a' },
      { t: 0.6,  a: { x: 0, lean: 14, head: -14, armN: [70, 20], armF: [56, 30], legN: [62, 40], legF: [-30, 26] },
                 b: { x: 15, lean: 2, head: 2, armN: [100, 20], armF: [90, 20], legN: [30, 36], legF: [-10, 26] } },
      { t: 0.74, a: { x: 2, lean: 30, armN: [80, 10], armF: [70, 20] },
                 b: { x: 17, rot: -36, lean: -6, head: 8, armN: [120, 20], armF: [130, 10], legN: [60, 20], legF: [0, 30] }, ease: 'in' },
      { t: 0.88, a: { x: 2, lean: 26, armN: [60, 20], armF: [46, 30], legN: [50, 60], legF: [-20, 36] },
                 b: { x: 24, rot: -84, lean: 0, armN: [150, 10], armF: [160, 10], legN: [40, 20], legF: [10, 20] }, ease: 'linear' },
      { t: 1,    a: { lean: 12, head: -14, armN: [20, 20], armF: [10, 20], legN: [28, 38], legF: [-14, 24] },
                 b: { x: 26, rot: -90, lean: 2, head: 10, armN: [160, 10], armF: [165, 10], legN: [14, 10], legF: [4, 14] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
