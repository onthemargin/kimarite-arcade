// Kakenage — hooking leg throw. a (blue belt, starts left) wins; b (red belt) has one leg hooked up from the inside and is tipped over.
(function (root) {
  'use strict';
  const move = {
    id: 'kakenage',
    result: 'down',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner turns side on, hooks his leg inside the other wrestler\'s leg and kicks it up while pulling him over with his arm.',
    watch: 'Blue standing on one leg, his other leg lifting Red\'s leg off the clay.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue takes a grip around Red\'s body' },
      { t: 0.44, text: 'Blue turns in and hooks Red\'s leg' },
      { t: 0.64, text: 'Blue kicks the leg up and pulls' },
      { t: 0.88, text: 'Red tips over onto the clay. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 22, head: -14, armN: [72, 20], armF: [58, 30], legN: [46, 66], legF: [-16, 40] },
                 b: { x: 13, lean: 22, head: -12, armN: [80, 20], armF: [56, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -1, lean: 0, head: 0, armN: [0, 30], armF: [0, 30], legN: [8, 16], legF: [-8, 16], face: -1 },
                 b: { x: 13, lean: 20 } },
      { t: 0.6,  a: { x: 1, lean: 48, head: -12, armN: [-46, -30], armF: [40, 50], legN: [-52, 24], legF: [12, 22] },
                 b: { x: 15, rot: 10, lean: 26, head: -10, armN: [80, 20], armF: [60, 30], legN: [38, 74], legF: [-10, 10] }, ease: 'out' },
      { t: 0.74, a: { x: 0, lean: 76, armN: [-20, -20], legN: [-82, 10], legF: [8, 16] },
                 b: { x: 6, lift: 7, rot: 58, lean: 30, head: -20, armN: [120, 10], armF: [100, 20], legN: [24, 60], legF: [-36, 20] } },
      { t: 0.88, a: { x: 4, lean: 60, armN: [40, 20], armF: [30, 30], legN: [-40, 30], legF: [10, 20] },
                 b: { x: -24, lift: 0, rot: 86, lean: 8, head: -28, armN: [150, 10], armF: [130, 20], legN: [-30, 30], legF: [6, 20] }, front: 'b', ease: 'linear' },
      { t: 1,    a: { x: 8, lean: 24, head: -14, armN: [26, 20], armF: [16, 20], legN: [22, 32], legF: [-12, 24] },
                 b: { x: -26, rot: 90, lean: 4, head: -20, armN: [160, 10], armF: [140, 10], legN: [-8, 16], legF: [0, 8] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
