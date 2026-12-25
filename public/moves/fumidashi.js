// Fumidashi — accidental step back out. a (blue belt, starts left) wins without attacking; b (red belt) puts a foot outside the ring by mistake.
(function (root) {
  'use strict';
  const move = {
    id: 'fumidashi',
    result: 'out',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner does nothing special: the other wrestler, with nobody pushing him, steps backwards out of the ring by mistake.',
    watch: 'Blue is not touching Red when Red\'s back foot lands outside.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.26, text: 'They wrestle for a grip and drift to the edge' },
      { t: 0.52, text: 'They break apart. Nobody is pushing' },
      { t: 0.68, text: 'Red shifts his back foot to reset' },
      { t: 0.84, text: 'It lands outside the ring. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -8, lean: 16, head: -12, armN: [66, 26], armF: [52, 30], legN: [30, 44], legF: [-16, 34] },
                 b: { x: 17, lean: 26, head: -14, armN: [66, 26], armF: [52, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: 6, lean: 14, legN: [44, 50], legF: [-22, 26] },
                 b: { x: 31, lean: 28, legN: [28, 44], legF: [-4, 40] } },
      { t: 0.55, a: { x: 8, lean: 20, head: -12, armN: [52, 48], armF: [36, 52], legN: [42, 62], legF: [-12, 38] },
                 b: { x: 40, lean: 20, armN: [52, 48], armF: [36, 52], legN: [40, 56], legF: [-8, 30] } },
      { t: 0.7,  a: { lean: 18 },
                 b: { x: 43, lean: 18, head: -8, legN: [30, 40], legF: [-36, 14] }, ease: 'in' },
      { t: 0.84, a: { lean: 14, armN: [40, 40], armF: [26, 42] },
                 b: { x: 47, lean: 8, armN: [50, 40], armF: [40, 40], legN: [14, 26], legF: [-28, 14] } },
      { t: 1,    a: { x: 8, lean: 10, head: -6, armN: [30, 30], armF: [20, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 49, lean: 4, head: -18, armN: [20, 20], armF: [10, 20], legN: [10, 20], legF: [-24, 12] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
