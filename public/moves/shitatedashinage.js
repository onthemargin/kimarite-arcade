// Shitatedashinage — pulling underarm throw. a (blue belt, starts left) wins; b (red belt) is dragged forward and down by an inside belt grip.
(function (root) {
  'use strict';
  const move = {
    id: 'shitatedashinage',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner grips the belt from under the other wrestler\'s arm, steps aside and drags him forward past him until he falls flat.',
    watch: 'Blue\'s low grip under Red\'s arm, dragging Red forward past him.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue grips the belt under Red\'s arm' },
      { t: 0.44, text: 'Blue steps aside and turns' },
      { t: 0.62, text: 'Blue drags Red forward by the belt' },
      { t: 0.88, text: 'Red falls flat on the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 30, head: -18, armN: [58, 24], armF: [50, 30], legN: [50, 70], legF: [-18, 44] },
                 b: { x: 13, lean: 20, head: -8, armN: [96, 10], armF: [60, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -8, lean: 0, head: 0, armN: [0, 30], armF: [0, 30], legN: [8, 16], legF: [-8, 16], face: -1 },
                 b: { x: 7, lean: 34, legN: [50, 56], legF: [-20, 24] }, front: 'b' },
      { t: 0.6,  a: { x: -6, lean: 40, head: -14, armN: [62, 10], armF: [30, 40], legN: [50, 66], legF: [-16, 40] },
                 b: { x: -16, lean: 58, head: -24, armN: [90, 20], armF: [70, 30], legN: [20, 30], legF: [-40, 14] } },
      { t: 0.74, a: { x: -14, lean: 46, armN: [70, 0], legN: [20, 40], legF: [-34, 26] },
                 b: { x: -26, rot: 34, lean: 46, armN: [124, 10], armF: [104, 20], legN: [44, 80], legF: [-50, 10] }, ease: 'linear' },
      { t: 0.88, a: { x: -18, lean: 50, armN: [60, 0], legN: [44, 56], legF: [-14, 36] },
                 b: { x: -32, rot: 84, lean: 8, head: -30, armN: [162, 8], armF: [142, 10], legN: [4, 20], legF: [-20, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -15, lean: 28, head: -14, armN: [40, 10], armF: [20, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: -34, rot: 90, lean: 2, head: -20, armN: [168, 4], armF: [152, 8], legN: [0, 6], legF: [-6, 12] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
