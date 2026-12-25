// Utchari — last-second pivot throw. a (blue belt, starts left) wins; b (red belt) drives him to the edge and is swung round and dumped.
(function (root) {
  'use strict';
  const move = {
    id: 'utchari',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: 'Pushed back to the very edge, the winner leans back, twists, and swings the charging wrestler round and down past him.',
    watch: "Blue's heels on the straw edge, then the backward lean and sudden twist.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Red drives Blue backwards' },
      { t: 0.48, text: 'Blue is at the edge, heels on the straw' },
      { t: 0.66, text: 'Blue leans back, lifts and twists' },
      { t: 0.9, text: 'Red is swung down first. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -18, lean: 14, head: -8, armN: [80, 28], armF: [66, 30], legN: [30, 44], legF: [-18, 30] },
                 b: { x: 8, lean: 30, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] } },
      { t: 0.42, a: { x: -32, lean: 6, legN: [36, 40], legF: [-2, 38] },
                 b: { x: -6, legN: [20, 50], legF: [-30, 22] } },
      { t: 0.56, a: { x: -41, lean: -14, head: 0, armN: [70, 50], armF: [56, 50], legN: [38, 56], legF: [0, 40] },
                 b: { x: -17, lean: 26, legN: [50, 66], legF: [-16, 40] } },
      { t: 0.68, a: { x: -41, lean: -30, head: 6, armN: [80, 70], armF: [66, 70], legN: [40, 50], legF: [4, 36] },
                 b: { x: -25, lift: 9, rot: 10, lean: 24, head: -10, armN: [100, 30], armF: [90, 30], legN: [20, 40], legF: [-20, 30] }, front: 'b', ease: 'out' },
      { t: 0.8,  a: { x: -37, face: -1, lean: 16, head: -10, armN: [60, 30], armF: [46, 30], legN: [34, 50], legF: [-16, 34] },
                 b: { x: -42, lift: 7, rot: 50, lean: 20, armN: [120, 20], armF: [105, 20], legN: [10, 50], legF: [-40, 20] }, ease: 'linear' },
      { t: 0.9,  a: { x: -34, lean: 30, armN: [50, 20], armF: [36, 20] },
                 b: { x: -50, lift: 0, rot: 86, lean: 8, head: -28, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'in' },
      { t: 1,    a: { x: -31, lean: 12, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: -51, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
