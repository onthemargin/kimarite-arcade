// Chongake — heel hook pull. a (blue belt, starts left) wins; b (red belt) has his heel hooked and pulled, and falls backwards.
(function (root) {
  'use strict';
  const move = {
    id: 'chongake',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner hooks his heel behind the other wrestler\'s heel and pulls that foot away, so he topples over backwards.',
    watch: 'Blue\'s outstretched leg catching the back of Red\'s front heel.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'They lock up, standing tall' },
      { t: 0.46, text: 'Blue hooks a heel behind Red\'s heel' },
      { t: 0.66, text: 'Blue pulls the foot and pushes Red back' },
      { t: 0.88, text: 'Red lands on his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -12, lean: 20, head: -14, armN: [84, 20], armF: [60, 30], legN: [44, 64], legF: [-14, 38] },
                 b: { x: 13, lean: 20, head: -12, armN: [70, 30], armF: [56, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -13, lean: 10, armN: [80, 24], legN: [60, 50], legF: [-22, 50] },
                 b: { lean: 16 } },
      { t: 0.6,  a: { x: -11, lean: 4, head: -8, armN: [88, 20], armF: [70, 30], legN: [72, 6], legF: [-30, 62] },
                 b: { x: 13, lean: 8, legN: [34, 40] }, front: 'a' },
      { t: 0.74, a: { x: -14, lean: -2, armN: [100, 10], armF: [84, 20], legN: [58, 40], legF: [-20, 44] },
                 b: { x: 14, rot: -32, lean: -4, head: 8, armN: [110, 30], armF: [130, 20], legN: [80, 14], legF: [-4, 30] }, ease: 'in' },
      { t: 0.88, a: { x: -14, lean: 8, armN: [60, 20], armF: [40, 30], legN: [40, 56], legF: [-14, 36] },
                 b: { x: 20, rot: -84, lean: 0, armN: [140, 10], armF: [150, 10], legN: [50, 20], legF: [10, 24] }, ease: 'linear' },
      { t: 1,    a: { lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 22, rot: -90, lean: 2, head: 10, armN: [160, 10], armF: [165, 10], legN: [14, 10], legF: [4, 14] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
