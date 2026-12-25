// Okuritsuriotoshi — lift and slam from behind. a (blue belt, starts left) wins; b (red belt) is turned round, picked up from behind and dropped onto the clay.
(function (root) {
  'use strict';
  const move = {
    id: 'okuritsuriotoshi',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: 'The winner gets behind the other wrestler, lifts him right off his feet and slams him down onto the clay.',
    watch: 'Red hoisted into the air from behind, then dropped where he was.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue knocks Red\'s shoulder sideways' },
      { t: 0.36, text: 'Red is spun round. Blue is behind him' },
      { t: 0.56, text: 'Blue hoists him into the air from behind' },
      { t: 0.9, text: 'Red is slammed down. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -12, lean: 20, head: -14, armN: [95, 5], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 14, lean: 10, head: -4, armN: [50, 40], armF: [70, 30], legN: [24, 36], legF: [-10, 28] } },
      { t: 0.36, a: { x: -6, lean: 18, armN: [80, 10], armF: [70, 15], legN: [30, 50], legF: [-24, 30] },
                 b: { x: 16, lean: 0, head: 0, face: 1, armN: [20, 30], armF: [-10, 30], legN: [8, 18], legF: [-8, 18] } },
      { t: 0.5,  a: { x: 3, lean: 24, head: -16, armN: [65, 25], armF: [55, 30], legN: [56, 76], legF: [-10, 46] },
                 b: { x: 16, lean: 8, head: -8, armN: [50, 40], armF: [30, 40], legN: [20, 28], legF: [-10, 24] } },
      { t: 0.62, a: { x: 5, lean: -6, head: -4, armN: [66, 30], armF: [56, 35], legN: [20, 30], legF: [-14, 24] },
                 b: { x: 17, lift: 9, lean: -8, head: 2, armN: [70, 60], armF: [50, 60], legN: [24, 32], legF: [6, 26] } },
      { t: 0.74, a: { x: 5, lean: -10, armN: [76, 30], armF: [66, 35] },
                 b: { x: 17, lift: 14, lean: -12, armN: [100, 40], armF: [80, 40], legN: [44, 40], legF: [14, 34] } },
      { t: 0.84, a: { x: 6, lean: 38, head: -18, armN: [62, 6], armF: [52, 10], legN: [52, 70], legF: [-10, 42] },
                 b: { x: 23, lift: 0, rot: 62, lean: 16, head: -10, armN: [120, 20], armF: [100, 20], legN: [30, 60], legF: [-10, 40] }, ease: 'in' },
      { t: 0.91, a: { x: 6, lean: 34 },
                 b: { x: 26, rot: 88, lean: 6, head: -26, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: 2, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 27, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
