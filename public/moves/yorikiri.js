// Yorikiri — force out. a (blue belt, starts left) wins; b (red belt) is walked out of the ring.
(function (root) {
  'use strict';
  const move = {
    id: 'yorikiri',
    result: 'out',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: 'Chest to chest, the winner grips the belt and walks the other wrestler backwards out of the ring.',
    watch: 'The hands on the belt, and the red wrestler running out of room.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.2,  text: 'Blue gets both hands on the belt' },
      { t: 0.42, text: 'Blue drives forward, step by step' },
      { t: 0.8,  text: 'Red is on the straw edge' },
      { t: 0.93, text: 'Red steps out. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -13, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] },
                 b: { x: 14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.4,  a: { x: -3, legN: [20, 50], legF: [-30, 22] },
                 b: { x: 24, lean: 6, legN: [38, 40], legF: [0, 40] } },
      { t: 0.56, a: { x: 8, legN: [50, 68], legF: [-14, 42] },
                 b: { x: 35, lean: 2, legN: [18, 34], legF: [-26, 20] } },
      { t: 0.72, a: { x: 18, legN: [20, 50], legF: [-30, 22] },
                 b: { x: 45, lean: -4, legN: [36, 38], legF: [-4, 40] } },
      { t: 0.84, a: { x: 24, lean: 34, legN: [48, 66], legF: [-18, 40] },
                 b: { x: 51, lean: -12, head: 6, armN: [110, 30], armF: [100, 30], legN: [22, 30], legF: [-28, 14] } },
      { t: 0.93, a: { x: 30, lean: 30 },
                 b: { x: 58, lean: -6, armN: [70, 40], armF: [60, 40], legN: [10, 26], legF: [-30, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 31, lean: 14, head: -6, armN: [40, 30], armF: [25, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 67, lean: 4, head: -4, armN: [20, 20], armF: [10, 20], legN: [14, 22], legF: [-12, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
