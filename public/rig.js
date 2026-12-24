// Kimarite Arcade — the wrestler rig. A pose is a handful of angles; solve() turns it
// into joint positions in scene pixels and rests the body on the ground. No DOM.
(function (root) {
  'use strict';

  const W = 176, H = 104;      // scene size in pixels
  const GROUND = 82;           // y of the ring surface
  const CX = 88;               // x of the ring centre
  const RING = 54;             // ring radius: the straw bales sit at CX - RING and CX + RING

  // Body measurements in scene pixels.
  const D = { thigh: 11, shin: 10, torso: 16, upper: 9, fore: 9, foot: 5,
              headR: 6, bellyR: 12, chestR: 9, thighR: 5, shinR: 3.5, armR: 3.5, toeR: 2.5 };

  // Pose values. Angles are degrees. For limbs 0 hangs straight down and positive swings
  // forward (the way the wrestler faces).
  //   x     hip position, pixels right of the ring centre
  //   lift  pixels the lowest point of the body is held above the ground (0 = resting on it)
  //   rot   whole body tipped forward (+) or backward (-); 90 = face down, -90 = on the back
  //   lean  torso bent forward (+) at the hips, on top of rot
  //   head  head tilt relative to the torso
  //   armN / armF   near and far arm: [shoulder, elbow]; elbow + bends the forearm forward/up
  //   legN / legF   near and far leg: [hip, knee]; knee + bends the shin backward
  //   face  1 faces right, -1 faces left
  const STANCE = { x: 0, lift: 0, rot: 0, lean: 22, head: -12,
                   armN: [45, 55], armF: [25, 55], legN: [42, 62], legF: [-12, 38], face: 1 };

  function merge(base, part) {
    const p = {};
    for (const k of Object.keys(base)) {
      const v = part && part[k] !== undefined ? part[k] : base[k];
      p[k] = Array.isArray(v) ? v.slice() : v;
    }
    return p;
  }

  const rad = d => d * Math.PI / 180;
  const add = (p, v, l) => [p[0] + v[0] * l, p[1] + v[1] * l];

  // pose -> { face, up, fwd, pts: { hip, belly, chest, shoulder, head, kneeN, ankleN, toeN, kneeF, ankleF, toeF, elbowN, wristN, elbowF, wristF } }
  function solve(p) {
    const f = p.face, tau = p.rot + p.lean;
    const up = [f * Math.sin(rad(tau)), -Math.cos(rad(tau))];
    const fwd = [f * Math.cos(rad(tau)), Math.sin(rad(tau))];
    const down = deg => [f * Math.sin(rad(deg)), Math.cos(rad(deg))];
    const pts = {};
    pts.hip = [0, 0];
    pts.belly = add(add(pts.hip, up, 7), fwd, 2.5);
    pts.chest = add(pts.hip, up, D.torso - 2);
    pts.shoulder = add(pts.hip, up, D.torso);
    const ht = tau + p.head;
    pts.head = add(pts.shoulder, [f * Math.sin(rad(ht)), -Math.cos(rad(ht))], D.headR + 1);
    for (const s of ['N', 'F']) {
      const leg = p['leg' + s], arm = p['arm' + s];
      const shinDeg = leg[0] - leg[1] - p.rot;
      pts['knee' + s] = add(pts.hip, down(leg[0] - p.rot), D.thigh);
      pts['ankle' + s] = add(pts['knee' + s], down(shinDeg), D.shin);
      pts['toe' + s] = add(pts['ankle' + s], [f * Math.cos(rad(shinDeg)), -Math.sin(rad(shinDeg))], D.foot);
      pts['elbow' + s] = add(pts.shoulder, down(arm[0] - tau), D.upper);
      pts['wrist' + s] = add(pts['elbow' + s], down(arm[0] + arm[1] - tau), D.fore);
    }
    let low = -Infinity;
    for (const k of Object.keys(pts)) low = Math.max(low, pts[k][1] + radius(k));
    const dx = CX + p.x, dy = GROUND - p.lift - low;
    for (const k of Object.keys(pts)) pts[k] = [pts[k][0] + dx, pts[k][1] + dy];
    return { face: f, up: up, fwd: fwd, pts: pts };
  }

  function radius(k) {
    if (k === 'belly') return D.bellyR;
    if (k === 'chest') return D.chestR;
    if (k === 'head') return D.headR;
    if (k === 'hip') return D.thighR;
    if (k === 'shoulder') return D.armR;
    if (k.startsWith('knee')) return D.thighR;
    if (k.startsWith('ankle')) return D.shinR;
    if (k.startsWith('toe')) return D.toeR;
    return D.armR;
  }

  // Body parts other than the feet that are touching the ground: in sumo, any of these loses.
  function contacts(s) {
    const out = [];
    for (const k of Object.keys(s.pts)) {
      if (k.startsWith('ankle') || k.startsWith('toe')) continue;
      if (s.pts[k][1] + radius(k) >= GROUND - 0.75) out.push(k);
    }
    return out;
  }

  function ease(kind, u) {
    if (kind === 'linear') return u;
    if (kind === 'in') return u * u;
    if (kind === 'out') return 1 - (1 - u) * (1 - u);
    return u * u * (3 - 2 * u);
  }

  const lerp = (a, b, u) => a + (b - a) * u;
  function mix(p, q, u) {
    const r = {};
    for (const k of Object.keys(p)) {
      if (k === 'face') r[k] = u >= 1 ? q[k] : p[k];
      else if (Array.isArray(p[k])) r[k] = p[k].map((v, i) => lerp(v, q[k][i], u));
      else r[k] = lerp(p[k], q[k], u);
    }
    return r;
  }

  // A move's keys only say what changes; expand them once into full poses.
  const cache = new WeakMap();
  function expand(move) {
    let full = cache.get(move);
    if (full) return full;
    full = [];
    let a = merge(STANCE, { x: -20, face: 1 }), b = merge(STANCE, { x: 20, face: -1 }), front = 'a';
    for (const k of move.keys) {
      a = merge(a, k.a); b = merge(b, k.b);
      if (k.front) front = k.front;
      full.push({ t: k.t, a: a, b: b, front: front, ease: k.ease });
    }
    cache.set(move, full);
    return full;
  }

  // The two poses at time t (0 = start of the move, 1 = finish) -> { a, b, front }
  function sample(move, t) {
    const full = expand(move);
    if (t <= full[0].t) return { a: merge(full[0].a), b: merge(full[0].b), front: full[0].front };
    const last = full[full.length - 1];
    if (t >= last.t) return { a: merge(last.a), b: merge(last.b), front: last.front };
    let i = 1;
    while (full[i].t < t) i++;
    const p = full[i - 1], q = full[i];
    const raw = (t - p.t) / (q.t - p.t), u = raw >= 1 ? 1 : ease(q.ease, raw);
    return { a: mix(p.a, q.a, u), b: mix(p.b, q.b, u), front: raw >= 1 ? q.front : p.front };
  }

  const api = { W: W, H: H, GROUND: GROUND, CX: CX, RING: RING, D: D, STANCE: STANCE,
                merge: merge, solve: solve, contacts: contacts, sample: sample, radius: radius };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.KARig = api;
})(typeof window !== 'undefined' ? window : globalThis);
