// Tsutaezori — under-arm slip drop. a (blue belt, starts left) wins; he slips under b's (red belt) outstretched arm and leans back on it to drag him down.
(function (root) {
  'use strict';
  const move = {
    id: 'tsutaezori',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: "The winner holds the other wrestler's outstretched arm, slips under the armpit and leans backwards on it to drag him down.",
    watch: "Blue ducking through under Red's arm while holding on to the wrist.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue catches Red\'s outstretched arm' },
      { t: 0.4, text: 'Blue ducks through under the armpit' },
      { t: 0.58, text: 'Blue leans back on the trapped arm' },
      { t: 0.88, text: 'Red is dragged down. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 18, head: -10, armN: [120, 16], armF: [108, 20], legN: [40, 56], legF: [-16, 36] },
                 b: { x: 12, lean: 26, head: -12, armN: [100, 0], armF: [40, 60], legN: [42, 58], legF: [-16, 36] } },
      { t: 0.42, a: { x: 0, lean: 44, head: -24, armN: [150, 30], armF: [138, 34], legN: [50, 76], legF: [-6, 50] },
                 b: { x: 9, lean: 24, armN: [108, -6] }, front: 'b' },
      { t: 0.55, a: { x: 11, lean: 12, head: -6, armN: [176, 50], armF: [164, 54], legN: [34, 48], legF: [-12, 34] },
                 b: { x: 5, lean: 30, head: -4, armN: [60, -60], legN: [36, 50], legF: [-14, 30] } },
      { t: 0.7,  a: { x: 12, lean: -26, head: 8, armN: [190, 40], armF: [178, 44], legN: [40, 56], legF: [6, 44] },
                 b: { x: -3, rot: 36, lean: 30, head: -16, armN: [20, -80], armF: [90, 20], legN: [50, 70], legF: [-30, 20] }, ease: 'in' },
      { t: 0.88, a: { lean: -30 },
                 b: { x: -12, rot: 86, lean: 6, armN: [-10, -80], armF: [130, 20], legN: [10, 24], legF: [-20, 28] }, ease: 'linear' },
      { t: 1,    a: { x: 14, lean: -12, head: 0, armN: [40, 30], armF: [26, 30], legN: [30, 44], legF: [-4, 30] },
                 b: { x: -14, rot: 90, lean: 4, head: -20, armN: [0, -60], armF: [140, 10], legN: [0, 8], legF: [-8, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
