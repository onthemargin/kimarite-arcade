// Okurigake — trip from behind. a (blue belt, starts left) wins; b (red belt) is turned round and has a leg hooked away from behind.
(function (root) {
  'use strict';
  const move = {
    id: 'okurigake',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.52, 1] },
    what: 'The winner gets behind the other wrestler and hooks his ankle out from under him with a foot, so he falls.',
    watch: 'Blue\'s foot reaching forward to hook Red\'s ankle from behind.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue knocks Red\'s shoulder sideways' },
      { t: 0.36, text: 'Red is spun round. Blue is behind him' },
      { t: 0.6, text: 'Blue hooks Red\'s ankle from behind' },
      { t: 0.88, text: 'Red trips and falls. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -12, lean: 20, head: -14, armN: [95, 5], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 14, lean: 10, head: -4, armN: [50, 40], armF: [70, 30], legN: [24, 36], legF: [-10, 28] } },
      { t: 0.36, a: { x: -6, lean: 18, armN: [80, 10], armF: [70, 15], legN: [30, 50], legF: [-24, 30] },
                 b: { x: 16, lean: 0, head: 0, face: 1, armN: [20, 30], armF: [-10, 30], legN: [8, 18], legF: [-8, 18] } },
      { t: 0.52, a: { x: 5, lean: 20, head: -16, armN: [70, 20], armF: [60, 25], legN: [40, 56], legF: [-18, 38] },
                 b: { x: 18, lean: 10, head: -8, armN: [50, 40], armF: [30, 40], legN: [20, 28], legF: [-10, 24] } },
      { t: 0.64, a: { x: 5, lean: 8, legN: [72, 6], legF: [-6, 30] },
                 b: { x: 19, lean: 12, legN: [-6, 16], legF: [22, 30] } },
      { t: 0.76, a: { x: 5, lean: 26, armN: [92, 0], armF: [82, 5], legN: [34, 60], legF: [-10, 34] },
                 b: { x: 25, rot: 30, lean: 24, armN: [110, 20], armF: [90, 20], legN: [-56, 70], legF: [26, 44] }, ease: 'in' },
      { t: 0.88, a: { x: 6, lean: 20, armN: [50, 20], armF: [40, 25], legN: [40, 56], legF: [-16, 36] },
                 b: { x: 31, rot: 86, lean: 6, head: -30, armN: [150, 10], armF: [130, 20], legN: [-30, 50], legF: [0, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 6, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 32, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [-10, 30], legF: [-4, 12] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
