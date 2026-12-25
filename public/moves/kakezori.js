// Kakezori — hooking backward drop. a (blue belt, starts left) wins; head under b's (red belt) arm, he hooks a leg and bends back to topple him over it.
(function (root) {
  'use strict';
  const move = {
    id: 'kakezori',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: "The winner ducks his head under the other wrestler's arm, hooks a leg behind his leg and bends backwards to topple him over it.",
    watch: "Blue's head under Red's armpit and his leg hooked behind Red's leg.",
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.26, text: 'Blue ducks his head under Red\'s arm' },
      { t: 0.42, text: 'Blue slips to Red\'s side' },
      { t: 0.56, text: 'Blue hooks a leg behind Red\'s leg' },
      { t: 0.86, text: 'Red topples onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -8, lean: 40, head: -20, armN: [70, 30], armF: [60, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 12, lean: 22, head: -10, armN: [112, 10], armF: [50, 40], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.42, a: { x: 4, lean: 0, head: 0, armN: [20, 20], armF: [14, 20], legN: [10, 20], legF: [-10, 20], face: -1 },
                 b: { x: 12, lean: 14, armN: [120, 20] }, front: 'a' },
      { t: 0.55, a: { x: 7, lean: -8, head: 6, armN: [-50, -20], armF: [30, 30], legN: [-44, 6], legF: [16, 30] },
                 b: { x: 13, lean: 6, head: 0, armN: [120, 30], legN: [30, 36], legF: [-10, 24] } },
      { t: 0.7,  a: { x: 9, lean: -22, head: 10, legN: [-56, 10], legF: [20, 40] },
                 b: { x: 22, rot: -30, lean: -4, head: 8, legN: [56, 30], legF: [0, 30] }, ease: 'in' },
      { t: 0.86, a: { x: 10, lean: -24 },
                 b: { x: 31, rot: -84, lean: 0, armN: [100, 20], armF: [40, 30], legN: [50, 40], legF: [20, 40] }, ease: 'linear' },
      { t: 1,    a: { x: 10, lean: -10, head: 0, armN: [30, 30], armF: [16, 30], legN: [-10, 20], legF: [24, 36] },
                 b: { x: 33, rot: -90, lean: 0, head: 0, armN: [30, 30], armF: [10, 30], legN: [30, 40], legF: [6, 20] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
