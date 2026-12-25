// Sotogake — outside leg trip. a (blue belt, starts left) wins; b (red belt) has his leg hooked from the outside and goes over backwards.
(function (root) {
  'use strict';
  const move = {
    id: 'sotogake',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.55, 1] },
    what: 'Chest to chest, the winner wraps a leg around the outside of the other wrestler\'s leg and drives him over backwards.',
    watch: 'Blue\'s leg curling around the outside of Red\'s leg.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'Blue holds the belt and steps in close' },
      { t: 0.5, text: 'Blue hooks a leg around the outside of Red\'s' },
      { t: 0.68, text: 'Blue leans in; Red cannot step back' },
      { t: 0.87, text: 'Red lands on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.4,  a: { x: -6, lean: 22, legN: [30, 50], legF: [-20, 30] },
                 b: { x: 16, lean: 6, legN: [34, 40], legF: [-14, 30] } },
      { t: 0.55, a: { x: -2, lean: 20, legN: [48, 2], legF: [-8, 24] },
                 b: { x: 16, lean: 0 }, front: 'a' },
      { t: 0.7,  a: { x: 4, lean: 36, legN: [50, 40], legF: [-24, 20] },
                 b: { x: 22, rot: -32, lean: -4, head: 6, armN: [110, 30], armF: [100, 30], legN: [56, 24], legF: [-6, 30] }, ease: 'in' },
      { t: 0.86, a: { x: 8, lean: 38, legN: [40, 56] },
                 b: { x: 30, rot: -78, armN: [120, 20], armF: [100, 20], legN: [60, 40], legF: [20, 40] }, ease: 'linear' },
      { t: 1,    a: { x: 9, lean: 12, head: -10, armN: [25, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 32, rot: -90, lean: 0, head: 8, armN: [110, 20], armF: [85, 25], legN: [45, 50], legF: [15, 30] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
