// Isamiashi — overstep. a (blue belt, starts left) wins while being driven back; b (red belt) attacks and steps out of the ring first.
(function (root) {
  'use strict';
  const move = {
    id: 'isamiashi',
    result: 'out',
    seconds: 3.2,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner is being driven backwards to the edge, but the attacker charges too far and puts his own foot outside the ring first.',
    watch: 'Red is the one attacking. Watch whose foot crosses the straw edge first.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Red gets the belt and drives Blue backwards' },
      { t: 0.56, text: 'Blue teeters on the straw edge, still inside' },
      { t: 0.72, text: 'Red lunges too far and his foot goes over' },
      { t: 0.86, text: 'Red is out first. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.24, a: { x: -14, lean: 12, head: -6, armN: [92, 28], armF: [80, 30], legN: [30, 44], legF: [-18, 30] },
                 b: { x: 12, lean: 28, head: -20, armN: [62, 22], armF: [48, 30], legN: [48, 70], legF: [-18, 40] } },
      { t: 0.38, a: { x: -25, lean: 6, legN: [38, 40], legF: [0, 40] },
                 b: { x: 1, legN: [20, 50], legF: [-30, 22] } },
      { t: 0.5,  a: { x: -35, lean: 2, legN: [18, 34], legF: [-26, 20] },
                 b: { x: -9, legN: [50, 68], legF: [-14, 42] } },
      { t: 0.6,  a: { x: -42, lean: -14, head: 6, armN: [110, 30], armF: [100, 30], legN: [16, 24], legF: [-10, 22] },
                 b: { x: -17, lean: 32, legN: [20, 50], legF: [-30, 22] }, front: 'b' },
      { t: 0.74, a: { x: -44, lean: -20, legN: [14, 20], legF: [-8, 18] },
                 b: { x: -39, lean: 30, head: -16, legN: [56, 0], legF: [-30, 35] }, ease: 'in' },
      { t: 0.88, a: { x: -42, lean: -6, armN: [70, 40], armF: [60, 40] },
                 b: { x: -55, lean: 20, armN: [50, 40], armF: [40, 40], legN: [30, 30], legF: [-20, 30] } },
      { t: 1,    a: { x: -41, lean: 6, head: -4, armN: [25, 25], armF: [15, 25], legN: [20, 30], legF: [-8, 20] },
                 b: { x: -64, lean: 8, head: -16, armN: [20, 20], armF: [10, 20], legN: [14, 22], legF: [-12, 18] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
