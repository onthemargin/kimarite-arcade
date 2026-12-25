// Ashitori — leg pick. a (blue belt, starts left) wins; b (red belt) has a leg held up and is hopped out of the ring.
(function (root) {
  'use strict';
  const move = {
    id: 'ashitori',
    result: 'out',
    seconds: 3.4,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner ducks low, wraps both arms around one of the other wrestler\'s legs, lifts it and drives him out on one foot.',
    watch: 'Both of Blue\'s arms around one leg, and Red hopping backwards.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.2,  text: 'Blue ducks low and grabs Red\'s leg' },
      { t: 0.42, text: 'Blue lifts the leg off the clay' },
      { t: 0.66, text: 'Red hops backwards on one foot' },
      { t: 0.93, text: 'Red hops out of the ring. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -9, lean: 56, head: -34, armN: [86, 10], armF: [76, 14], legN: [56, 84], legF: [-14, 50] },
                 b: { x: 14, lean: 24, head: -10, armN: [60, 30], armF: [50, 30], legN: [40, 54], legF: [-16, 34] } },
      { t: 0.42, a: { x: -6, lean: 40, head: -24, armN: [84, 50], armF: [72, 50], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 17, lean: 4, head: 0, armN: [100, 30], armF: [120, 20], legN: [78, 40], legF: [2, 14] }, front: 'a' },
      { t: 0.6,  a: { x: 2, lean: 22, head: -14, armN: [78, 70], armF: [66, 70], legN: [22, 48], legF: [-30, 24] },
                 b: { x: 27, lean: -8, head: 4, armN: [120, 20], armF: [140, 10], legN: [92, 30], legF: [-6, 16] } },
      { t: 0.74, a: { x: 12, legN: [50, 68], legF: [-14, 42] },
                 b: { x: 37, lift: 3, legF: [6, 30] } },
      { t: 0.86, a: { x: 21, legN: [22, 48], legF: [-30, 24] },
                 b: { x: 46, lift: 0, lean: -14, legF: [-8, 14] } },
      { t: 0.94, a: { x: 28, legN: [46, 64], legF: [-16, 40] },
                 b: { x: 55, lift: 3, legF: [4, 26] }, ease: 'linear' },
      { t: 1,    a: { x: 30, lean: 14, head: -6, armN: [50, 40], armF: [36, 40], legN: [30, 44], legF: [-12, 28] },
                 b: { x: 62, lift: 0, lean: -2, head: -4, armN: [40, 20], armF: [30, 20], legN: [40, 34], legF: [-10, 16] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
