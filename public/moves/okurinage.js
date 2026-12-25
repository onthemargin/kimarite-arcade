// Okurinage — throw from behind. a (blue belt, starts left) wins; b (red belt) is turned round, gripped from behind and swung down.
(function (root) {
  'use strict';
  const move = {
    id: 'okurinage',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.5, 1] },
    what: 'The winner gets behind the other wrestler, grips his belt, then twists round and flings him down onto the clay.',
    watch: 'Blue holding the belt from behind, then swinging Red round to the other side.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue knocks Red\'s shoulder sideways' },
      { t: 0.36, text: 'Red is spun round. Blue is behind him' },
      { t: 0.6, text: 'Blue grips the belt and twists round' },
      { t: 0.92, text: 'Red is flung down. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -12, lean: 20, head: -14, armN: [95, 5], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 14, lean: 10, head: -4, armN: [50, 40], armF: [70, 30], legN: [24, 36], legF: [-10, 28] } },
      { t: 0.36, a: { x: -6, lean: 18, armN: [80, 10], armF: [70, 15], legN: [30, 50], legF: [-24, 30] },
                 b: { x: 16, lean: 0, head: 0, face: 1, armN: [20, 30], armF: [-10, 30], legN: [8, 18], legF: [-8, 18] } },
      { t: 0.5,  a: { x: 3, lean: 22, head: -16, armN: [65, 25], armF: [55, 30], legN: [48, 66], legF: [-18, 40] },
                 b: { x: 16, lean: 8, head: -8, armN: [50, 40], armF: [30, 40], legN: [20, 28], legF: [-10, 24] } },
      { t: 0.62, a: { x: 4, lean: 4, head: -6, armN: [60, 40], armF: [50, 45], legN: [20, 30], legF: [-20, 22] },
                 b: { x: 13, lift: 4, lean: -6, head: 4, armN: [70, 50], armF: [50, 50], legN: [26, 30], legF: [6, 24] } },
      { t: 0.72, a: { x: 4, lean: 0, face: -1, armN: [20, 60], armF: [10, 60], legN: [8, 18], legF: [-8, 18] },
                 b: { x: 3, lift: 5, lean: 0, head: 0, face: -1, armN: [30, 30], armF: [10, 30], legN: [10, 20], legF: [-6, 20] }, front: 'b' },
      { t: 0.82, a: { x: 9, lean: 26, head: -16, armN: [72, 10], armF: [62, 15], legN: [42, 58], legF: [-16, 36] },
                 b: { x: -14, lift: 0, rot: 42, lean: 20, head: -10, armN: [110, 20], armF: [90, 20], legN: [30, 60], legF: [-40, 10] }, ease: 'linear' },
      { t: 0.92, a: { x: 11, lean: 22, armN: [50, 20], armF: [40, 25] },
                 b: { x: -24, rot: 86, lean: 8, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: 12, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: -26, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
