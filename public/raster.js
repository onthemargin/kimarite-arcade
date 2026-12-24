// Kimarite Arcade — draws the ring and two wrestlers into a small buffer of palette
// indices, one byte per scene pixel. Every body part gets a one-pixel dark outline,
// which is what makes it read as a sprite. No DOM: app.js copies the result to a canvas.
(function (root) {
  'use strict';
  const R = typeof module !== 'undefined' && module.exports ? require('./rig.js') : root.KARig;
  const W = R.W, H = R.H, GROUND = R.GROUND, CX = R.CX, RING = R.RING, D = R.D;

  const PALETTE = [
    [22, 17, 43],    // 0 wall
    [33, 25, 64],    // 1 wall band
    [58, 45, 99],    // 2 crowd
    [91, 42, 134],   // 3 roof curtain
    [242, 193, 78],  // 4 gold
    [212, 172, 116], // 5 clay top
    [176, 136, 86],  // 6 clay side
    [128, 96, 60],   // 7 clay shadow
    [236, 216, 150], // 8 straw
    [244, 239, 225], // 9 white
    [24, 14, 26],    // 10 outline
    [242, 188, 146], // 11 skin a
    [206, 148, 110], // 12 skin a, far side
    [226, 166, 120], // 13 skin b
    [186, 126, 88],  // 14 skin b, far side
    [34, 22, 32],    // 15 hair
    [52, 92, 224],   // 16 belt a
    [214, 52, 66],   // 17 belt b
    [63, 166, 107],  // 18 green tassel
  ];
  const INK = { wall: 0, band: 1, crowd: 2, roof: 3, gold: 4, clayTop: 5, clay: 6, clayDark: 7, straw: 8, white: 9,
                outline: 10, skinA: 11, skinAFar: 12, skinB: 13, skinBFar: 14, hair: 15, beltA: 16, beltB: 17, green: 18 };

  // ---- shapes, drawn into a scratch mask whose bounding box is tracked ----
  const mask = new Uint8Array(W * H);
  let x0, y0, x1, y1;
  function begin() { x0 = W; y0 = H; x1 = -1; y1 = -1; }
  function put(x, y, c) {
    mask[y * W + x] = c;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  function capsule(ax, ay, bx, by, r, c) {
    const lx = Math.max(0, Math.floor(Math.min(ax, bx) - r)), hx = Math.min(W - 1, Math.ceil(Math.max(ax, bx) + r));
    const ly = Math.max(0, Math.floor(Math.min(ay, by) - r)), hy = Math.min(H - 1, Math.ceil(Math.max(ay, by) + r));
    const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
    for (let y = ly; y <= hy; y++) for (let x = lx; x <= hx; x++) {
      const px = x + 0.5 - ax, py = y + 0.5 - ay;
      let u = len2 ? (px * dx + py * dy) / len2 : 0;
      u = u < 0 ? 0 : u > 1 ? 1 : u;
      const ex = px - dx * u, ey = py - dy * u;
      if (ex * ex + ey * ey <= r * r) put(x, y, c);
    }
  }
  const circle = (p, r, c) => capsule(p[0], p[1], p[0], p[1], r, c);
  const limb = (p, q, r, c) => capsule(p[0], p[1], q[0], q[1], r, c);

  // Copy the mask onto the frame: outline first, then the colours, then clear the mask.
  function commit(buf) {
    if (x1 < 0) return;
    const lx = Math.max(0, x0 - 1), hx = Math.min(W - 1, x1 + 1), ly = Math.max(0, y0 - 1), hy = Math.min(H - 1, y1 + 1);
    for (let y = ly; y <= hy; y++) for (let x = lx; x <= hx; x++) {
      const i = y * W + x;
      if (mask[i]) continue;
      if ((x > 0 && mask[i - 1]) || (x < W - 1 && mask[i + 1]) || (y > 0 && mask[i - W]) || (y < H - 1 && mask[i + W])) buf[i] = INK.outline;
    }
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * W + x;
      if (mask[i]) { buf[i] = mask[i]; mask[i] = 0; }
    }
  }
  function part(buf, draw) { begin(); draw(); commit(buf); }

  // ---- the hall: wall, crowd, hanging roof, clay platform, straw bales ----
  let hall = null;
  function buildHall() {
    const b = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let c = y % 12 < 6 ? INK.wall : INK.band;
      if (y >= GROUND - 42 && y < GROUND - 8 && (x + (y >> 2) * 3) % 7 === 0 && y % 4 === 0) c = INK.crowd;
      if (y >= GROUND - 42 && y < GROUND - 8 && (x + (y >> 2) * 3) % 7 === 0 && y % 4 === 1) c = INK.crowd;
      b[y * W + x] = c;
    }
    for (let y = 0; y < 9; y++) for (let x = 20; x < W - 20; x++) b[y * W + x] = INK.roof;
    for (let x = 20; x < W - 20; x++) b[9 * W + x] = INK.gold;
    for (const [tx, c] of [[24, INK.green], [W - 27, INK.beltB]]) {
      for (let y = 10; y < 22; y++) for (let x = tx; x < tx + 3; x++) b[y * W + x] = y > 18 ? INK.gold : c;
    }
    for (let y = GROUND; y < H; y++) {
      const half = 76 + (y - GROUND) * 0.7;
      for (let x = Math.max(0, Math.round(CX - half)); x < Math.min(W, Math.round(CX + half)); x++) {
        b[y * W + x] = y < GROUND + 2 ? INK.clayTop : (y - GROUND) % 6 === 5 ? INK.clayDark : INK.clay;
      }
    }
    for (const sx of [CX - 8, CX + 6]) for (let x = sx; x < sx + 3; x++) b[GROUND * W + x] = INK.white;
    hall = b;
    for (const ex of [CX - RING, CX + RING]) part(b, () => circle([ex, GROUND - 0.5], 2.6, INK.straw));
  }

  // ---- one wrestler ----
  function wrestler(buf, s, skin, far, belt) {
    const p = s.pts, up = s.up, fwd = s.fwd;
    const off = (q, u, f) => [q[0] + up[0] * u + fwd[0] * f, q[1] + up[1] * u + fwd[1] * f];
    const arm = (side, c) => part(buf, () => {
      limb(p.shoulder, p['elbow' + side], D.armR, c);
      limb(p['elbow' + side], p['wrist' + side], D.armR - 0.4, c);
      circle(p['wrist' + side], D.armR, c);
    });
    const leg = (side, c) => part(buf, () => {
      limb(p.hip, p['knee' + side], D.thighR + 0.6, c);
      limb(p['knee' + side], p['ankle' + side], D.shinR, c);
      limb(p['ankle' + side], p['toe' + side], D.toeR, c);
    });
    arm('F', far);
    leg('F', far);
    part(buf, () => {
      limb(p.hip, p.shoulder, 8, skin);
      circle(p.chest, D.chestR, skin);
      circle(p.belly, D.bellyR, skin);
    });
    part(buf, () => {                                   // the belt, wrapped low around the belly
      limb(off(p.hip, 1, -8.5), off(p.hip, 1, 12), 2.8, belt);
      limb(off(p.hip, 1, 11.5), off(p.hip, -6, 9), 1.8, belt);
    });
    part(buf, () => {                                   // head, hair and topknot
      circle(off(p.head, 0.8, -1), D.headR, INK.hair);
      limb(off(p.head, 6, 2), off(p.head, 6.8, -2.5), 1.5, INK.hair);
      circle(off(p.head, -0.8, 1), D.headR - 0.8, skin);
    });
    const eye = off(p.head, -0.3, 3.6);
    const ex = Math.floor(eye[0]), ey = Math.floor(eye[1]);
    if (ex >= 0 && ex < W && ey >= 0 && ey < H) buf[ey * W + ex] = INK.outline;
    leg('N', skin);
    arm('N', skin);
  }

  // One picture. sample is what KARig.sample returns; out is reused if given.
  function frame(sample, out) {
    if (!hall) buildHall();
    const buf = out || new Uint8Array(W * H);
    buf.set(hall);
    const a = () => wrestler(buf, R.solve(sample.a), INK.skinA, INK.skinAFar, INK.beltA);
    const b = () => wrestler(buf, R.solve(sample.b), INK.skinB, INK.skinBFar, INK.beltB);
    if (sample.front === 'b') { a(); b(); } else { b(); a(); }
    return buf;
  }

  // Palette indices -> RGBA bytes for a canvas ImageData.
  function rgba(buf, out) {
    const px = out || new Uint8ClampedArray(W * H * 4);
    for (let i = 0; i < buf.length; i++) {
      const c = PALETTE[buf[i]];
      px[i * 4] = c[0]; px[i * 4 + 1] = c[1]; px[i * 4 + 2] = c[2]; px[i * 4 + 3] = 255;
    }
    return px;
  }

  const api = { PALETTE: PALETTE, INK: INK, frame: frame, rgba: rgba };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.KARaster = api;
})(typeof window !== 'undefined' ? window : globalThis);
