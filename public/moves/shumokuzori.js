// Shumokuzori — shoulder-carry backward drop. a (blue belt, starts left) wins; he hoists b (red belt) across both shoulders and drops him behind.
(function (root) {
  'use strict';
  const move = {
    id: 'shumokuzori',
    result: 'down',
    seconds: 3.6,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: "The winner ducks under, hoists the other wrestler across both shoulders, stands up and tips backwards to drop him behind.",
    watch: "Red lying across the top of Blue's shoulders, high in the air.",
    cues: [
      { t: 0.02, text: 'They charge. Blue ducks under' },
      { t: 0.28, text: 'Blue gets his shoulders under Red\'s belly' },
      { t: 0.56, text: 'Blue stands up with Red across his shoulders' },
      { t: 0.72, text: 'Blue tips backwards' },
      { t: 0.93, text: 'Red drops behind him. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -12, lean: 50, armN: [80, 20], armF: [70, 20], legN: [50, 80], legF: [-10, 50] },
                 b: { x: 13, lean: 30, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -4, lean: 62, head: -24, armN: [130, 10], armF: [96, 10], legN: [54, 84], legF: [0, 58] },
                 b: { x: 12, lean: 46, head: -16, armN: [60, 20], armF: [40, 20], legN: [30, 40], legF: [-10, 30] } },
      { t: 0.4,  a: { x: 3, lean: 52 },
                 b: { x: 9, lift: 8, rot: 50, lean: 30, armN: [30, 10], armF: [20, 10], legN: [30, 30], legF: [10, 30] } },
      { t: 0.56, a: { x: 2, lean: 4, head: -4, armN: [168, 10], armF: [150, 10], legN: [20, 30], legF: [-10, 24] },
                 b: { x: 4, lift: 38, rot: 90, lean: 0, head: -10, legN: [14, 20], legF: [-4, 24] } },
      { t: 0.66, a: { lean: 0 }, b: { x: 3 } },
      { t: 0.78, a: { x: 0, lean: -26, head: 8, legN: [40, 56], legF: [6, 44] },
                 b: { x: -12, lift: 20, rot: 135, legN: [60, 60], legF: [40, 60] }, ease: 'in' },
      { t: 0.88, a: { lean: -34 },
                 b: { x: -30, lift: 8, rot: 220 }, ease: 'linear' },
      { t: 0.94, a: { lean: -28 },
                 b: { x: -37, lift: 0, rot: 264 }, ease: 'linear' },
      { t: 1,    a: { x: 0, lean: -12, head: 0, armN: [40, 30], armF: [26, 30], legN: [30, 44], legF: [-4, 30] },
                 b: { x: -39, rot: 270, lean: 0, head: 0, armN: [40, 30], armF: [20, 30], legN: [20, 30], legF: [0, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
