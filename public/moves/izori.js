// Izori — backward body drop. a (blue belt, starts left) wins; he dives under b (red belt), grabs the knees and tips him over his back.
(function (root) {
  'use strict';
  const move = {
    id: 'izori',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: "The winner dives under the other wrestler's charge, grabs him around the knees and bends backwards so he tumbles over behind.",
    watch: "Blue ducking very low, both hands at Red's knees, then arching back.",
    cues: [
      { t: 0.02, text: 'They charge. Blue goes very low' },
      { t: 0.26, text: 'Blue dives under and grabs both knees' },
      { t: 0.55, text: 'Red is draped over Blue\'s back' },
      { t: 0.7, text: 'Blue straightens and bends backwards' },
      { t: 0.92, text: 'Red tumbles over behind him. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -12, lean: 50, armN: [80, 20], armF: [70, 20], legN: [50, 80], legF: [-10, 50] },
                 b: { x: 13, lean: 30, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.27, a: { x: -3, lean: 74, head: -30, armN: [112, 10], armF: [102, 10], legN: [56, 86], legF: [0, 60] },
                 b: { x: 14, lean: 44, head: -16, armN: [50, 20], armF: [40, 20], legN: [30, 40], legF: [-10, 30] } },
      { t: 0.42, a: { x: 2, lean: 66 },
                 b: { x: 12, lift: 3, lean: 58, head: -20 } },
      { t: 0.55, a: { x: 2, lean: 40, head: -14, armN: [96, 20], armF: [86, 20], legN: [44, 64], legF: [-6, 44] },
                 b: { x: 6, lift: 12, rot: 30, lean: 50, legN: [40, 30], legF: [20, 30] } },
      { t: 0.7,  a: { x: 0, lean: -20, head: 8, armN: [130, 20], armF: [120, 20], legN: [40, 56], legF: [6, 44] },
                 b: { x: -10, lift: 18, rot: 120, lean: 20, armN: [150, 10], armF: [140, 10], legN: [60, 60], legF: [40, 60] }, ease: 'linear' },
      { t: 0.84, a: { lean: -32 },
                 b: { x: -30, lift: 8, rot: 210, lean: 10 }, ease: 'linear' },
      { t: 0.92, a: { lean: -28 },
                 b: { x: -38, lift: 0, rot: 262, lean: 4 }, ease: 'linear' },
      { t: 1,    a: { x: 0, lean: -12, head: 0, armN: [40, 30], armF: [26, 30], legN: [30, 44], legF: [-4, 30] },
                 b: { x: -40, rot: 270, lean: 0, head: 0, armN: [40, 30], armF: [20, 30], legN: [20, 30], legF: [0, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
