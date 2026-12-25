// Susoharai — rear foot sweep. a (blue belt, starts left) wins; b (red belt) is turned away, then has his rear foot swept forward from behind and sits down on the clay.
(function (root) {
  'use strict';
  const move = {
    id: 'susoharai',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.58, 1] },
    what: 'After turning the other wrestler away, the winner sweeps his back foot forward from behind so he drops onto his backside.',
    watch: 'Red turned to face away, then Blue\'s foot sweeping his rear heel.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.3, text: 'Blue pulls sideways and Red is spun round' },
      { t: 0.5, text: 'Blue is now behind Red, holding the belt' },
      { t: 0.64, text: 'Blue sweeps Red\'s back foot from behind' },
      { t: 0.86, text: 'Red drops onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.36, a: { x: -14, lean: 12, head: -10, armN: [70, 30], armF: [56, 30], legN: [24, 36], legF: [-20, 30] },
                 b: { x: 12, lean: 0, head: 0, armN: [30, 30], armF: [20, 30], legN: [14, 28], legF: [-14, 28], face: 1 } },
      { t: 0.48, a: { x: -9, lean: 20, armN: [80, 10], armF: [70, 14], legN: [40, 56], legF: [-16, 34] },
                 b: { x: 16, lean: 18, head: -10, armN: [50, 40], armF: [40, 40], legN: [34, 40], legF: [-24, 20] } },
      { t: 0.58, a: { x: -7, lean: 2, armN: [72, 20], armF: [62, 24], legN: [38, 6], legF: [-8, 20] },
                 b: { x: 17, lean: 10 }, front: 'a' },
      { t: 0.7,  a: { x: -9, lean: -6, legN: [68, 0], legF: [-4, 16] },
                 b: { x: 20, rot: -32, lean: 0, head: 6, armN: [100, 30], armF: [90, 30], legN: [64, 20], legF: [50, 8] }, ease: 'in' },
      { t: 0.85, a: { x: -22, lean: 6, armN: [40, 20], armF: [26, 30], legN: [24, 36], legF: [-20, 30] },
                 b: { x: 25, rot: -80, armN: [110, 20], armF: [90, 20], legN: [55, 40], legF: [35, 30] }, front: 'b', ease: 'linear' },
      { t: 1,    a: { x: -27, lean: 12, head: -10, armN: [25, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 26, rot: -90, lean: 0, head: 8, armN: [110, 20], armF: [85, 25], legN: [45, 50], legF: [15, 30] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
