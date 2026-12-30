// The domino chain as pure maths, for any number of pages: where each one stands, when it rises, when it is struck and
// how far it falls. The path starts straight, then spirals in; the last page leans on the slab in the middle.
import { curve } from './ease';

export const SLAB = { h: 1, w: 0.72, d: 0.05 }; // a page
export const KEEP = { h: 1.12, w: 0.56, d: 0.12 }; // the slab that does not fall
const GAP = 0.36; // distance between neighbours along the path
const R_IN = 2.2; // the clearing in the middle
const RHO = 1.0; // the last curl, tight enough to end at the centre
const FINAL = 0.3; // heading of the last pages, radians away from straight at the camera (+z)
const STEP = 0.004;

type P = { x: number; z: number; hx: number; hz: number };
export type Stand = { x: number; z: number; yaw: number };
/** Fine points along the path from the outer ring to the centre, for a ring spacing and a number of turns. */
const trace = (pitch: number, turns: number, R = R_IN, DS = STEP) => {
  const b = pitch / (2 * Math.PI), rOut = R + pitch * turns, pts: P[] = [];
  for (let u = 0; u < turns * 2 * Math.PI; ) {
    const r = rOut - b * u, dx = -b * Math.cos(u) - r * Math.sin(u), dz = b * Math.sin(u) - r * Math.cos(u), l = Math.hypot(dx, dz);
    pts.push({ x: r * Math.cos(u), z: -r * Math.sin(u), hx: dx / l, hz: dz / l }); u += DS / l;
  }
  // tighten the curve until the heading points at the centre, then go straight there
  let { x, z, hx, hz } = pts[pts.length - 1], was = 0;
  for (let i = 0; i < 4000; i++) {
    const c = hx * -z - hz * -x, facing = hx * -x + hz * -z;
    if (facing > 0 && (Math.abs(c) < DS || c * was < 0)) break; was = c;
    const a = -DS / RHO, nx = hx * Math.cos(a) - hz * Math.sin(a), nz = hx * Math.sin(a) + hz * Math.cos(a);
    hx = nx; hz = nz; x += hx * DS; z += hz * DS; pts.push({ x, z, hx, hz });
  }
  for (let d = Math.hypot(x, z); d > DS; d -= DS) { x += hx * DS; z += hz * DS; pts.push({ x, z, hx, hz }); }
  return { pts, len: pts.length * DS, end: Math.atan2(hx, hz) };
};
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

const build = (N: number) => {
  // The spiral has to end facing the camera, so only turns of m and a fixed fraction fit. Pick the figure whose rings stand about 0.95
  // apart with 22 pages in the straight start; when none does, the clearing gets wider or the start longer.
  let RUN = 22, turns = 0.15, R = 2.2 + N / 60, best = 1e9, pitch = 1;
  const size = (p: number, m: number, r: number) => trace(p, m + (r < 2.5 ? 0.155 : r < 3.5 ? 0.22 : 0.24), r, 0.05).len / GAP; // pages on the curve
  for (let m = 1; m < 9; m++) for (const r of [R_IN, 3, 3.8]) {
    let lo = 0.5, hi = 2; for (let i = 0; i < 9; i++) { const p = (lo + hi) / 2; if (size(p, m, r) < N - 22) lo = p; else hi = p; }
    const run = lo < 0.82 ? Math.round(N - size(0.9, m, r)) : lo > 1.7 ? Math.round(N - size(1.7, m, r)) : 22;
    const cost = (run === 22 ? Math.abs(lo - 0.92) : 0.5 + (run < 22 ? (22 - run) * 0.08 : (run - 22) * 0.06)) + (r - R_IN) * 0.3;
    if (run >= 9 && cost < best) { best = cost; RUN = run; turns = m; R = r; }
  }
  const spiral = best < 2, want = (N - RUN) * GAP; // else few pages: a line that hooks round the slab
  const solve = () => { let lo = 0.4, hi = 1.9; for (let i = 0; i < 28; i++) { pitch = (lo + hi) / 2; if (trace(pitch, turns, R).len < want) lo = pitch; else hi = pitch; } };
  for (let k = 0; k < 6; k++) { if (spiral) solve(); turns = Math.max(0.05, turns + wrap(FINAL - trace(pitch, turns, R).end) / (2 * Math.PI)); }
  if (spiral) solve();
  const path = trace(pitch, turns, R), f = path.pts[0]; if (!spiral) RUN = Math.max(0, N - Math.floor(path.len / GAP));
  const spare = path.len - (N - RUN) * GAP, off = spiral && Math.abs(spare) < 0.05 ? 0 : spare; // measured back from the slab, so the last page always reaches it
  const stands: Stand[] = Array.from({ length: N }, (_, i) => {
    const s = (i - RUN) * GAP + off; // measured from where the curve starts; before it, straight on
    if (s < 0) return { x: f.x + f.hx * s, z: f.z + f.hz * s, yaw: Math.atan2(f.hx, f.hz) };
    const p = path.pts[Math.min(path.pts.length - 1, Math.round(s / STEP))]; return { x: p.x, z: p.z, yaw: Math.atan2(p.hx, p.hz) };
  });
  // resting angles, solved from the slab backwards: each page leans on the next one
  const REACH = (GAP - SLAB.d) / SLAB.h, flat = Math.acos(SLAB.d / GAP) - 0.02, rest = new Array<number>(N);
  let next = Math.asin((GAP - SLAB.d / 2 - KEEP.d / 2) / SLAB.h); rest[N - 1] = next;
  for (let i = N - 2; i >= 0; i--) { rest[i] = Math.min(flat, next + Math.asin(REACH * Math.cos(next))); next = rest[i]; }

  // seconds after the tip at which page i is struck: a slow start, a rush through the spiral, then knocks one can count
  const e = N - 1, a = Math.min(5, e * 0.15), b = Math.min(40, e * 0.4), z = e - Math.min(10, e * 0.12), z1 = z - Math.min(15, e * 0.14), y = b + (z1 - b) * (380 / 476);
  const T = [0.55 * (a / 5), 0.7 * ((b - a) / 35), 1.2 * Math.sqrt((y - b) / 380), 0.55 * Math.sqrt((z1 - y) / 96), 0.6 * ((z - z1) / 15), 0.85 * ((e - z) / 10)];
  let at = 0; const keys: [number, number][] = [[0, 0], ...[a, b, y, z1, z, e].map((v, i): [number, number] => [(at += Math.max(0.12, T[i])), v])], WAVE = at, front = curve(keys);
  const hitAt: number[] = []; { let t = 0; for (let i = 0; i < N; i++) { while (front(t) < i && t < WAVE) t += 0.0005; hitAt.push(t); } }
  /** Fall of one page, 0..1, `s` seconds after it is struck: it accelerates, then settles onto the next. No rebound. */
  const fall = (s: number, i: number) => {
    if (s <= 0) return 0;
    const gap = i < N - 1 ? hitAt[i + 1] - hitAt[i] : 0.1, u = Math.min(1, s / (Math.max(0.3, gap * 3.2) * (i > N - 8 ? 1.15 : 1)));
    return 1 - Math.pow(1 - Math.pow(u, 1.75), 2.1);
  };
  /** Every page's lean, `s` seconds after the tip. Solved from the far end: a page cannot pass through the one ahead. */
  const angles = (s: number): Float64Array => {
    const o = new Float64Array(N); if (s <= 0) return o; let n = 0;
    for (let i = N - 1; i >= 0; i--) { const free = rest[i] * fall(s - hitAt[i], i); o[i] = i === N - 1 ? free : Math.min(free, n + Math.asin(REACH * Math.cos(n))); n = o[i]; }
    return o;
  };
  /** Seconds after the count starts at which page i rises from the floor. */
  const riseAt = (i: number) => 2.3 * Math.pow(i / (N - 1), 1 / 2.7);
  const hero = stands[0], keeper: Stand = { x: 0, z: 0, yaw: path.end };
  return { N, stands, hero, keeper, hitAt, WAVE, angles, riseAt, /** size of the figure next to the one with 542 pages */ scale: Math.hypot(hero.x, hero.z) / 10.88372, RUN, pitch, turns };
};
export type Chain = ReturnType<typeof build>;
const made = new Map<number, Chain>();
export const chain = (N: number) => { let c = made.get(N); if (!c) made.set(N, (c = build(N))); return c; };
