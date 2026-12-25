// Tsuridashi — lift out. a (blue belt, starts left) wins; b (red belt) is lifted off his feet and carried out of the ring.
(function (root) {
  'use strict';
  const move = {
    id: 'tsuridashi',
    result: 'out',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: 'The winner grips the belt with both hands, lifts the other wrestler clear off the ground and carries him out of the ring.',
    watch: "Red's feet leaving the clay, and staying off it all the way to the edge.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue gets both hands on the belt' },
      { t: 0.5, text: 'Blue lifts Red off his feet' },
      { t: 0.7, text: 'Blue carries Red toward the edge' },
      { t: 0.94, text: 'Red is set down outside. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 13, lean: 14, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.42, a: { x: -8, lean: 22, armN: [58, 40], armF: [44, 44], legN: [58, 86], legF: [-6, 56] },
                 b: { x: 13, lean: 8 } },
      { t: 0.56, a: { x: -6, lean: -10, head: -4, armN: [50, 60], armF: [36, 60], legN: [30, 40], legF: [-14, 26] },
                 b: { x: 12, lift: 12, lean: 10, head: 4, armN: [120, 30], armF: [105, 30], legN: [24, 50], legF: [-4, 50] }, ease: 'out' },
      { t: 0.7,  a: { x: 8, legN: [16, 36], legF: [-26, 20] },
                 b: { x: 26, lift: 12, legN: [34, 60], legF: [4, 40] } },
      { t: 0.84, a: { x: 24, legN: [34, 44], legF: [-12, 28] },
                 b: { x: 42, lift: 12, legN: [20, 44], legF: [-8, 56] } },
      { t: 0.94, a: { x: 36, lean: 6, legN: [18, 36], legF: [-26, 20] },
                 b: { x: 58, lift: 4, lean: 6, legN: [12, 20], legF: [-10, 22] }, ease: 'linear' },
      { t: 1,    a: { x: 38, lean: 12, head: -8, armN: [40, 30], armF: [25, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 66, lift: 0, lean: 4, head: -4, armN: [20, 20], armF: [10, 20], legN: [14, 22], legF: [-12, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
