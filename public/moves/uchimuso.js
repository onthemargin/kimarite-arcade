// Uchimusō — inner-thigh prop twist. a (blue belt, starts left) wins; b (red belt) has his thigh flicked up from the inside and is twisted over.
(function (root) {
  'use strict';
  const move = {
    id: 'uchimuso',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner flicks the back of his hand up the inside of the other wrestler\'s thigh to lift the leg, then twists him over onto the clay.',
    watch: 'Blue\'s hand between Red\'s legs, and Red\'s front leg popping up.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.24, text: 'They lock up chest to chest' },
      { t: 0.44, text: 'Blue drops a hand inside Red\'s thigh' },
      { t: 0.62, text: 'Blue flicks the leg up and twists' },
      { t: 0.88, text: 'Red rolls onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 26, head: -16, armN: [62, 22], armF: [70, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 22, head: -12, armN: [80, 28], armF: [66, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -8, lean: 42, head: -24, armN: [40, 4], armF: [84, 30], legN: [54, 76], legF: [-28, 44] },
                 b: { x: 14, lean: 22 }, front: 'a' },
      { t: 0.6,  a: { x: -6, lean: 30, head: -18, armN: [62, 34], armF: [70, 50], legN: [50, 70], legF: [-30, 44] },
                 b: { x: 15, rot: -12, lean: 14, head: -4, armN: [80, 20], armF: [60, 30], legN: [78, 50], legF: [-6, 20] } },
      { t: 0.74, a: { x: -4, lean: 26, armN: [84, 30], armF: [50, 50] },
                 b: { x: 19, rot: -46, lean: 8, armN: [60, 30], armF: [20, 30], legN: [90, 40], legF: [10, 30] }, ease: 'in' },
      { t: 0.88, a: { x: -6, lean: 24, armN: [56, 20], armF: [40, 30], legN: [36, 50], legF: [-22, 34] },
                 b: { x: 23, rot: -84, lean: 2, head: 6, armN: [30, 20], armF: [-20, 10], legN: [70, 60], legF: [20, 30] }, ease: 'linear' },
      { t: 1,    a: { x: -9, lean: 10, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 24, rot: -90, lean: 0, head: 8, armN: [24, 20], armF: [-24, 10], legN: [44, 60], legF: [10, 20] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
