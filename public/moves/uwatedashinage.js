// Uwatedashinage — pulling overarm throw. a (blue belt, starts left) wins; b (red belt) is pulled past and down by an outside belt grip.
(function (root) {
  'use strict';
  const move = {
    id: 'uwatedashinage',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner grips the belt over the other wrestler\'s arm, steps aside and pulls him past until he drops to his hands and knees.',
    watch: 'Blue stepping out of the way and pulling Red\'s belt past him.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue reaches over the arm for the belt' },
      { t: 0.44, text: 'Blue steps aside and opens up' },
      { t: 0.62, text: 'Blue pulls Red past him by the belt' },
      { t: 0.88, text: 'Red drops to hands and knees. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 24, head: -16, armN: [96, -30], armF: [50, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 26, head: -14, armN: [60, 30], armF: [50, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -6, lean: 0, head: 0, armN: [0, 30], armF: [0, 30], legN: [8, 16], legF: [-8, 16], face: -1 },
                 b: { x: 6, lean: 36, legN: [50, 56], legF: [-20, 24] }, front: 'b' },
      { t: 0.6,  a: { x: 0, lean: 20, head: -8, armN: [46, 4], armF: [30, 40], legN: [30, 40], legF: [-20, 24] },
                 b: { x: -13, lean: 56, head: -22, armN: [84, 20], armF: [60, 30], legN: [20, 30], legF: [-40, 14] } },
      { t: 0.74, a: { x: -8, lean: 34, armN: [42, 0], legN: [44, 56], legF: [-14, 36] },
                 b: { x: -24, rot: 16, lean: 60, armN: [100, 10], armF: [84, 20], legN: [60, 90], legF: [16, 70] }, ease: 'linear' },
      { t: 0.88, a: { x: -14, lean: 38, armN: [40, 6], legN: [30, 40], legF: [-20, 30] },
                 b: { x: -34, rot: 0, lean: 84, head: -36, armN: [70, 30], armF: [84, 14], legN: [6, 92], legF: [-6, 86] }, ease: 'linear' },
      { t: 1,    a: { x: -15, lean: 30, head: -14, armN: [38, 8], armF: [20, 20], legN: [26, 36], legF: [-14, 26] },
                 b: { x: -36, lean: 86, head: -40, armN: [74, 26], armF: [88, 10], legN: [4, 92], legF: [-8, 86] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
