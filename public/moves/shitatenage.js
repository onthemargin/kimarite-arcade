// Shitatenage — underarm throw. a (blue belt, starts left) wins; b (red belt) is twisted over by a belt grip from under his arm.
(function (root) {
  'use strict';
  const move = {
    id: 'shitatenage',
    result: 'down',
    seconds: 3,
    // Cartoon video: two clips joined (4 s + 3 s). at = where they join in the video, t = that point in the move.
    video: { at: [0, 4 / 7, 1], t: [0, 0.6, 1] },
    what: 'The winner slips his arm under the other wrestler\'s arm to grab the belt, then turns and twists him over onto his back.',
    watch: 'Blue\'s arm going underneath Red\'s arm, low on the belt.',
    cues: [
      { t: 0.02, text: 'They charge at each other' },
      { t: 0.22, text: 'Blue reaches under the arm for the belt' },
      { t: 0.44, text: 'Blue gets low and digs in' },
      { t: 0.62, text: 'Blue turns and heaves on the belt' },
      { t: 0.88, text: 'Red is spun onto his back. Blue wins.' },
    ],
    keys: [
      { t: 0,    a: { x: -20 }, b: { x: 20 } },
      { t: 0.12, a: { x: -13, lean: 34, armN: [70, 30], armF: [55, 35] },
                 b: { x: 13, lean: 34, armN: [70, 30], armF: [55, 35] }, ease: 'in' },
      { t: 0.26, a: { x: -13, lean: 30, head: -18, armN: [58, 24], armF: [50, 30], legN: [50, 70], legF: [-18, 44] },
                 b: { x: 13, lean: 18, head: -8, armN: [96, 10], armF: [60, 30], legN: [40, 56], legF: [-16, 36] } },
      { t: 0.44, a: { x: -12, lean: 36, armN: [62, 20], legN: [54, 78], legF: [-18, 50] },
                 b: { x: 13, lean: 14 } },
      { t: 0.6,  a: { x: -20, lean: 12, head: -8, armN: [72, 10], armF: [40, 50], legN: [24, 40], legF: [-34, 26] },
                 b: { x: 6, lean: 8, head: -4, armN: [104, 10], armF: [40, 40], legN: [42, 40], legF: [-30, 16] }, front: 'b', ease: 'in' },
      { t: 0.67, a: { x: -27, lean: 2, armN: [60, 10], legN: [20, 30], legF: [-30, 24] },
                 b: { x: -1, lean: 0, head: 0, armN: [14, 30], armF: [-10, 30], legN: [8, 16], legF: [-8, 16], face: 1 }, ease: 'linear' },
      { t: 0.86, a: { x: -42, lean: 6, armN: [34, 16] },
                 b: { x: 0, rot: -84, lean: 0, head: 8, armN: [124, 0], armF: [92, 10], legN: [34, 20], legF: [62, 40] }, ease: 'linear' },
      { t: 1,    a: { x: -48, lean: 8, head: -14, armN: [20, 20], armF: [10, 20], legN: [26, 36], legF: [-14, 24] },
                 b: { x: 0, rot: -90, head: 4, armN: [70, 10], armF: [50, 10], legN: [6, 10], legF: [22, 30] }, ease: 'out' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = move;
  else root.KAMoves.add(move);
})(typeof window !== 'undefined' ? window : globalThis);
