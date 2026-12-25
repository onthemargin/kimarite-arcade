// Watashikomi — thigh grab push-down. a (blue belt, starts left) wins; b (red belt) has his thigh held from the outside while blue leans his weight on him until he goes down.
(function (root) {
  'use strict';
  const move = {
    id: 'watashikomi',
    result: 'down',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner clamps one hand around the outside of the other wrestler\'s thigh and leans on him with his whole body until he goes down.',
    watch: 'One hand holding Red\'s thigh while Blue\'s chest pushes him back.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.3, text: 'Blue drives Red back toward the edge' },
      { t: 0.5, text: 'Blue grabs the outside of Red\'s thigh' },
      { t: 0.66, text: 'Blue leans his whole weight on Red' },
      { t: 0.88, text: 'Red goes down on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.38, a: { x: -3, lean: 30, legN: [20, 50], legF: [-30, 22] },
                 b: { x: 23, lean: 6, legN: [38, 40], legF: [0, 40] } },
      { t: 0.5,  a: { x: 7, lean: 44, head: -24, armN: [72, 16], armF: [92, 20], legN: [50, 68], legF: [-14, 42] },
                 b: { x: 32, lean: 0, legN: [44, 40], legF: [-20, 20] }, front: 'a' },
      { t: 0.6,  a: { x: 13, lean: 46, legN: [24, 46], legF: [-30, 24] },
                 b: { x: 37, lean: -10, head: 4, armN: [110, 30], armF: [100, 30], legN: [58, 50], legF: [-16, 16] } },
      { t: 0.74, a: { x: 19, lean: 52, legN: [48, 64], legF: [-20, 36] },
                 b: { x: 42, rot: -36, lean: -4, legN: [64, 50], legF: [0, 24] }, ease: 'in' },
      { t: 0.87, a: { x: 22, lean: 44, armN: [60, 20], armF: [70, 20] },
                 b: { x: 46, rot: -80, armN: [110, 20], armF: [90, 20], legN: [50, 50], legF: [20, 30] }, ease: 'linear' },
      { t: 1,    a: { x: 22, lean: 12, head: -10, armN: [25, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 47, rot: -90, lean: 0, head: 8, armN: [110, 20], armF: [85, 25], legN: [45, 50], legF: [15, 30] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
