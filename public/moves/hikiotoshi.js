// Hikiotoshi — pull down. a (blue belt, starts left) wins; b (red belt) is pulled forward by the arms and falls at his feet.
(function (root) {
  'use strict';
  const move = {
    id: 'hikiotoshi',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.54, 1] },
    what: "The winner grabs the other wrestler's arms and pulls him forward while backing away, so he falls at the winner's feet.",
    watch: "Blue walking backwards while pulling Red's arms toward the ground.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue takes hold of Red\'s arms' },
      { t: 0.4, text: 'Blue backs away, pulling' },
      { t: 0.6, text: 'Red stumbles forward after him' },
      { t: 0.86, text: 'Red is pulled onto the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 22, head: -14, armN: [75, 25], armF: [65, 25], legN: [44, 62], legF: [-16, 38] },
                 b: { x: 13, lean: 30, head: -14, armN: [80, 10], armF: [70, 10], legN: [42, 60], legF: [-16, 36] } },
      { t: 0.4,  a: { x: -21, lean: 12, armN: [62, 40], armF: [52, 40], legN: [10, 30], legF: [-34, 26] },
                 b: { x: 6, lean: 44, head: -18, armN: [96, 0], armF: [86, 0], legN: [54, 60], legF: [-28, 18] } },
      { t: 0.54, a: { x: -29, lean: 0, head: -8, armN: [46, 62], armF: [36, 62], legN: [30, 44], legF: [-16, 30] },
                 b: { x: 4, rot: 6, lean: 56, head: -22, armN: [104, 0], armF: [94, 0], legN: [30, 60], legF: [-44, 10] } },
      { t: 0.7,  a: { x: -36, lean: 6, armN: [50, 30], armF: [40, 30], legN: [10, 30], legF: [-30, 26] },
                 b: { x: 3, rot: 48, lean: 30, armN: [124, 0], armF: [114, 0], legN: [36, 64], legF: [-50, 10] }, ease: 'linear' },
      { t: 0.86, a: { x: -41, lean: 14, armN: [50, 10], armF: [40, 10], legN: [28, 40], legF: [-16, 28] },
                 b: { x: 2, rot: 86, lean: 6, head: -28, armN: [150, 10], armF: [135, 15], legN: [6, 20], legF: [-20, 28] }, ease: 'linear' },
      { t: 1,    a: { x: -44, lean: 10, head: -16, armN: [24, 20], armF: [12, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 2, rot: 90, lean: 4, head: -20, armN: [140, 20], armF: [124, 24], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
