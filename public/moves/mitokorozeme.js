// Mitokorozeme — triple attack. a (blue belt, starts left) wins; b (red belt) has one leg hooked, the other thigh grabbed and a head in his chest all at once.
(function (root) {
  'use strict';
  const move = {
    id: 'mitokorozeme',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner attacks three places at once: he hooks one leg, grabs the other thigh and pushes his head into the chest.',
    watch: 'Three things together: Blue\'s leg hook, his hand on the thigh, his head pushing.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue gets his head into Red\'s chest' },
      { t: 0.44, text: 'Blue hooks a leg around Red\'s leg' },
      { t: 0.6,  text: 'Blue grabs the other thigh and drives' },
      { t: 0.88, text: 'Red goes over backwards. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -9, lean: 40, head: -30, armN: [70, 20], armF: [56, 30], legN: [48, 70], legF: [-16, 42] },
                 b: { x: 14, lean: 16, head: -6, armN: [70, 30], armF: [60, 30], legN: [38, 50], legF: [-14, 32] } },
      { t: 0.44, a: { x: -4, lean: 44, legN: [60, 30], legF: [-24, 40] },
                 b: { x: 15, lean: 8, legN: [34, 42], legF: [-10, 28] }, front: 'a' },
      { t: 0.6,  a: { x: -2, lean: 46, head: -34, armN: [80, 20], armF: [66, 10], legN: [64, 44], legF: [-26, 40] },
                 b: { x: 16, lean: 0, head: 4, armN: [100, 20], armF: [90, 30], legN: [36, 40], legF: [-8, 24] } },
      { t: 0.74, a: { x: 4, lean: 50, armF: [70, 30], legN: [60, 50], legF: [-30, 30] },
                 b: { x: 20, rot: -36, lean: -6, head: 8, armN: [120, 20], armF: [130, 10], legN: [70, 20], legF: [30, 40] }, ease: 'in' },
      { t: 0.88, a: { x: 8, lean: 40, armN: [70, 20], armF: [60, 30], legN: [50, 70], legF: [-18, 40] },
                 b: { x: 28, rot: -86, lean: 0, armN: [150, 10], armF: [160, 10], legN: [50, 20], legF: [20, 30] }, ease: 'linear' },
      { t: 1,    a: { lean: 16, head: -14, armN: [24, 20], armF: [14, 20], legN: [30, 40], legF: [-14, 26] },
                 b: { x: 30, rot: -90, lean: 2, head: 10, armN: [160, 10], armF: [165, 10], legN: [14, 10], legF: [4, 14] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
