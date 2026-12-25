// Ketaguri — ankle kick and pull. a (blue belt, starts left) wins; b (red belt) charges in, has his leg kicked outwards and is pulled down by the arm.
(function (root) {
  'use strict';
  const move = {
    id: 'ketaguri',
    result: 'down',
    seconds: 2.6,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'Right at the opening charge, the winner hops aside, kicks the other wrestler\'s leg away and pulls him down by the arm.',
    watch: 'It happens at the very start: Blue never locks up, he just kicks and pulls.',
    cues: [
      { t: 0.02, text: 'Red charges in low and fast' },
      { t: 0.3,  text: 'Blue hops back instead of meeting him' },
      { t: 0.46, text: 'Blue catches Red\'s arm' },
      { t: 0.6,  text: 'Blue kicks Red\'s leading leg away' },
      { t: 0.86, text: 'Red dives onto the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.14, a: { x: -17, lean: 26, armN: [60, 40], armF: [45, 45] },
                 b: { x: 12, lean: 40, head: -22, armN: [80, 30], armF: [65, 35], legN: [50, 60], legF: [-30, 20] }, ease: 'in' },
      { t: 0.3,  a: { x: -21, lean: 10, head: -8, armN: [90, 10], armF: [70, 20], legN: [40, 50], legF: [-10, 30] },
                 b: { x: 7, lean: 44, legN: [20, 40], legF: [-6, 60] } },
      { t: 0.45, a: { x: -22, lean: 4, armN: [98, -6], armF: [80, 10], legN: [50, 70], legF: [-16, 36] },
                 b: { x: 4, lean: 46, armN: [96, 10], legN: [52, 50], legF: [-30, 20] }, front: 'a' },
      { t: 0.6,  a: { x: -22, lean: 0, armN: [100, -10], legN: [62, 8], legF: [-20, 46] },
                 b: { x: 3, lean: 48 }, ease: 'in' },
      { t: 0.74, a: { x: -30, lean: 14, armN: [50, 10], armF: [40, 20], legN: [30, 30], legF: [-24, 30] },
                 b: { x: 3, rot: 40, lean: 34, head: -20, armN: [120, 10], armF: [110, 20], legN: [-20, 40], legF: [-44, 10] }, ease: 'linear' },
      { t: 0.88, a: { x: -39, lean: 8, armN: [36, 16], armF: [30, 30], legN: [24, 36], legF: [-20, 26] },
                 b: { x: 6, rot: 84, lean: 8, head: -28, armN: [150, 10], armF: [130, 20], legN: [4, 20], legF: [-20, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -43, lean: 8, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 7, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
