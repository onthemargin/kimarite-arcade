// Sabaori — forward bear-down. a (blue belt, starts left) wins; b (red belt) is pulled in by the belt and pressed down from above until his knees give way.
(function (root) {
  'use strict';
  const move = {
    id: 'sabaori',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: 'The winner grips the belt with both hands, pulls the other wrestler in close and leans his whole weight on top until his knees buckle.',
    watch: 'Blue rising up and bearing down on Red\'s shoulders; Red\'s knees folding.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue gets both hands on the belt' },
      { t: 0.42, text: 'Blue pulls Red in tight against his chest' },
      { t: 0.62, text: 'Blue leans all his weight down on Red' },
      { t: 0.86, text: 'Red\'s knees hit the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 14, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.42, a: { x: -10, lean: 14, head: -10, armN: [70, 40], armF: [58, 46], legN: [28, 36], legF: [-16, 26] },
                 b: { x: 10, lean: 4, head: 0, legN: [26, 36], legF: [-14, 26] } },
      { t: 0.56, a: { x: -8, lean: 24, head: -4, armN: [66, 30], armF: [54, 36], legN: [18, 20], legF: [-22, 14] },
                 b: { x: 11, lean: -6, head: 8, armN: [100, 20], armF: [90, 20], legN: [36, 52], legF: [-4, 40] }, front: 'b' },
      { t: 0.72, a: { x: -5, lean: 36, armN: [56, 20], armF: [46, 24], legN: [22, 26], legF: [-26, 16] },
                 b: { x: 15, lean: -12, head: 12, armN: [110, 20], armF: [100, 20], legN: [46, 84], legF: [14, 76] }, ease: 'in' },
      { t: 0.86, a: { x: -3, lean: 44, head: -8, armN: [44, 14], armF: [36, 18], legN: [30, 40], legF: [-28, 20] },
                 b: { x: 18, lean: -10, head: 10, armN: [80, 30], armF: [70, 30], legN: [34, 146], legF: [16, 130] }, ease: 'linear' },
      { t: 1,    a: { x: -8, lean: 20, head: -14, armN: [30, 20], armF: [20, 20], legN: [28, 38], legF: [-14, 24] },
                 b: { x: 20, lean: 4, head: -16, armN: [40, 20], armF: [30, 20], legN: [30, 142], legF: [14, 128] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
