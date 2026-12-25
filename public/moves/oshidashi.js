// Oshidashi — push out. a (blue belt, starts left) wins; b (red belt) is pushed out of the ring, no belt grip.
(function (root) {
  'use strict';
  const move = {
    id: 'oshidashi',
    result: 'out',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.56, 1] },
    what: 'With open hands on the chest and never touching the belt, the winner shoves the other wrestler backwards out of the ring.',
    watch: 'Blue\'s arms: pushing with straight elbows, no grip on the belt.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.2,  text: 'Blue plants both palms on the chest' },
      { t: 0.42, text: 'Blue shoves, arms out straight' },
      { t: 0.78, text: 'Red is pushed back to the edge' },
      { t: 0.92, text: 'Red is pushed out. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -14, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 14, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -14, lean: 30, head: -22, armN: [88, 40], armF: [76, 44], legN: [46, 66], legF: [-18, 40] },
                 b: { x: 15, lean: 8, head: -4, armN: [70, 60], armF: [58, 60], legN: [30, 44], legF: [-18, 30] } },
      { t: 0.4,  a: { x: -6, lean: 34, armN: [112, 4], armF: [104, 6], legN: [22, 50], legF: [-32, 22] },
                 b: { x: 27, lean: -4, head: 2, armN: [60, 70], armF: [50, 70], legN: [36, 40], legF: [-2, 38] } },
      { t: 0.56, a: { x: 4, lean: 36, armN: [114, 2], armF: [106, 4], legN: [50, 68], legF: [-14, 42] },
                 b: { x: 38, lean: -8, head: 4, armN: [80, 60], armF: [70, 60], legN: [18, 34], legF: [-26, 20] } },
      { t: 0.72, a: { x: 14, lean: 36, legN: [22, 50], legF: [-32, 22] },
                 b: { x: 48, lean: -12, armN: [100, 40], armF: [90, 40], legN: [36, 38], legF: [-4, 40] } },
      { t: 0.84, a: { x: 22, lean: 40, armN: [116, 0], armF: [108, 2], legN: [48, 66], legF: [-18, 40] },
                 b: { x: 55, lean: -16, head: 8, armN: [120, 30], armF: [110, 30], legN: [22, 30], legF: [-28, 14] } },
      { t: 0.92, a: { x: 27, lean: 36 },
                 b: { x: 62, lean: -8, armN: [80, 40], armF: [70, 40], legN: [10, 26], legF: [-30, 20] }, ease: 'linear' },
      { t: 1,    a: { x: 29, lean: 16, head: -6, armN: [50, 30], armF: [35, 30], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 69, lean: 4, head: -4, armN: [20, 20], armF: [10, 20], legN: [14, 22], legF: [-12, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
