// Harimanage — backward belt throw. a (blue belt, starts left) wins; b (red belt) is thrown behind blue by a grip taken over his back.
(function (root) {
  'use strict';
  const move = {
    id: 'harimanage',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'Pushed backwards, the winner reaches over the other wrestler\'s shoulder, grabs the back of his belt and flings him past and down behind.',
    watch: 'Blue\'s arm reaching right over Red\'s bent back to the belt.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Red gets low and drives Blue back' },
      { t: 0.46, text: 'Blue reaches over Red\'s back for the belt' },
      { t: 0.66, text: 'Blue turns and heaves Red past him' },
      { t: 0.86, text: 'Red lands behind Blue. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -15, lean: 8, head: -6, armN: [84, 20], armF: [70, 30], legN: [30, 44], legF: [-18, 30] },
                 b: { x: 11, lean: 46, head: -24, armN: [50, 40], armF: [40, 40], legN: [48, 70], legF: [-18, 40] } },
      { t: 0.4,  a: { x: -25, lean: 6, armN: [126, -30], legN: [38, 40], legF: [0, 40] },
                 b: { x: 1, lean: 52, legN: [20, 50], legF: [-30, 22] } },
      { t: 0.55, a: { x: -31, lean: 16, head: -10, armN: [108, -56], armF: [60, 40], legN: [30, 40], legF: [-30, 20] },
                 b: { x: -6, lean: 56, legN: [50, 68], legF: [-14, 42] }, front: 'b' },
      { t: 0.7,  a: { x: -28, lean: 0, head: -4, armN: [6, 30], armF: [0, 30], legN: [15, 25], legF: [-15, 20], face: -1 },
                 b: { x: -26, rot: 30, lean: 50, armN: [110, 20], armF: [100, 20], legN: [30, 70], legF: [-50, 10] }, ease: 'linear' },
      { t: 0.85, a: { x: -21, lean: 18, head: -14, armN: [56, 16], armF: [44, 20], legN: [34, 44], legF: [-18, 30] },
                 b: { x: -44, rot: 84, lean: 10, head: -30, armN: [150, 10], armF: [130, 20], legN: [6, 24], legF: [-22, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -17, lean: 8, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: -47, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
