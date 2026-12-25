// Tottari — arm-bar throw. a (blue belt, starts left) wins; b (red belt) is swung down by his own arm.
(function (root) {
  'use strict';
  const move = {
    id: 'tottari',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner catches the other wrestler\'s outstretched arm in both hands, hugs it tight and swings him forward and down past him.',
    watch: 'Red\'s pushing arm being caught, then Red dragged past Blue by it.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Red thrusts an arm at Blue\'s chest' },
      { t: 0.44, text: 'Blue catches the arm in both hands' },
      { t: 0.64, text: 'Blue turns side-on and pulls it through' },
      { t: 0.88, text: 'Red is swung to the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -15, lean: 12, head: -6, armN: [60, 60], armF: [50, 60], legN: [36, 50], legF: [-18, 34] },
                 b: { x: 13, lean: 22, head: -14, armN: [92, 4], armF: [50, 50], legN: [42, 58], legF: [-18, 36] } },
      { t: 0.44, a: { x: -14, lean: 16, armN: [84, 30], armF: [62, 50] },
                 b: { x: 12, lean: 26, armN: [94, 0] } },
      { t: 0.6,  a: { x: -12, lean: 30, head: -18, armN: [64, 50], armF: [44, 60], legN: [40, 56], legF: [-30, 30] },
                 b: { x: 5, lean: 46, head: -20, armN: [100, 0], armF: [40, 40], legN: [58, 62], legF: [-30, 16] }, front: 'a' },
      { t: 0.74, a: { x: -8, lean: 4, head: -6, armN: [24, 30], armF: [12, 30], legN: [20, 30], legF: [-16, 24], face: -1 },
                 b: { x: -14, rot: 30, lean: 44, armN: [120, 0], armF: [90, 20], legN: [30, 70], legF: [-50, 10] }, ease: 'in' },
      { t: 0.88, a: { x: -6, lean: 22, armN: [50, 20], armF: [36, 24], legN: [34, 46], legF: [-20, 30] },
                 b: { x: -26, rot: 84, lean: 10, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -4, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: -27, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
