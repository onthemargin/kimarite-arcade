// Sakatottari — arm-bar counter. a (blue belt, starts left) wins; b (red belt) has his arm-bar turned against him and goes down.
(function (root) {
  'use strict';
  const move = {
    id: 'sakatottari',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'With his arm trapped in the other wrestler\'s two-handed hold, the winner bends it back, twists his hips and throws the holder down.',
    watch: 'Red is the one holding the arm, yet Red is the one who falls.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Red catches Blue\'s arm in both hands' },
      { t: 0.44, text: 'Red pulls on the trapped arm' },
      { t: 0.62, text: 'Blue steps in and wrenches the arm back' },
      { t: 0.88, text: 'Red is flung to the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 22, head: -14, armN: [92, 4], armF: [50, 50], legN: [42, 58], legF: [-18, 36] },
                 b: { x: 14, lean: 14, head: -8, armN: [84, 30], armF: [62, 50], legN: [36, 50], legF: [-18, 34] } },
      { t: 0.44, a: { x: -7, lean: 42, head: -20, armN: [100, 0], legN: [56, 62], legF: [-28, 18] },
                 b: { x: 16, lean: 28, head: -16, armN: [64, 50], armF: [44, 60], legN: [40, 56], legF: [-30, 30] }, front: 'b' },
      { t: 0.6,  a: { x: 0, lean: 16, head: -10, armN: [70, 76], armF: [84, 20], legN: [56, 80], legF: [-30, 44] },
                 b: { x: 15, lean: 42, head: -18, armN: [70, 30], armF: [50, 40], legN: [56, 70], legF: [-28, 18] }, front: 'a' },
      { t: 0.74, a: { x: -10, lean: 4, armN: [10, 100], armF: [60, 30], legN: [24, 40], legF: [-34, 28] },
                 b: { x: 10, rot: 38, lean: 40, armN: [110, 10], armF: [96, 16], legN: [30, 70], legF: [-50, 10] }, ease: 'in' },
      { t: 0.88, a: { x: -26, lean: 16, armN: [30, 50], armF: [40, 30], legN: [28, 38], legF: [-28, 24] },
                 b: { x: 8, rot: 84, lean: 10, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -32, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 8, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
