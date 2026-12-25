// Nimaigeri — ankle kick twist. a (blue belt, starts left) wins; b (red belt) is hoisted, kicked on the outside of the ankle and twisted down.
(function (root) {
  'use strict';
  const move = {
    id: 'nimaigeri',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'The winner hoists the other wrestler by the belt, kicks the outside of his ankle with the sole of the foot and twists him down.',
    watch: 'Red pulled up onto his toes, then Blue\'s foot striking his ankle.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.26, text: 'Blue takes the belt with both hands' },
      { t: 0.48, text: 'Blue hoists Red up onto his toes' },
      { t: 0.66, text: 'Blue kicks the outside of Red\'s ankle' },
      { t: 0.86, text: 'Red is twisted down to the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.4,  a: { x: -10, lean: 12, head: -10, armN: [70, 40], armF: [56, 44], legN: [32, 46], legF: [-16, 30] },
                 b: { x: 11, lean: 6, legN: [22, 32], legF: [-14, 24] } },
      { t: 0.55, a: { x: -10, lean: 0 },
                 b: { x: 10, lift: 4, lean: 4, head: 4, legN: [14, 18], legF: [-8, 16] } },
      { t: 0.68, a: { x: -10, lean: -6, legN: [50, 4], legF: [-4, 14] },
                 b: { x: 10, lift: 4, rot: 22, legN: [-24, 10], legF: [-44, 20] }, front: 'a', ease: 'in' },
      { t: 0.84, a: { x: -30, lean: 6, armN: [44, 20], armF: [30, 40], legN: [22, 36], legF: [-30, 26] },
                 b: { x: 8, lift: 0, rot: 72, lean: 10, head: -20, armN: [130, 20], armF: [110, 20], legN: [-10, 20], legF: [-34, 24] }, front: 'b', ease: 'linear' },
      { t: 1,    a: { x: -38, lean: 12, head: -10, armN: [25, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 8, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
