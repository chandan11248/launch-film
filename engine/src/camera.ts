// The cameras of the three scenes. Every number of a shot runs along its own smooth curve or adds up from moves that may
// overlap, so the speed never jumps and the camera never quite stands still.
import { chain } from './chain';
import { curve, E, span } from './ease';
import type { Body, Hook, Pose, Room, Spot, Terminal, Track, V3, Walk } from './plan';
import type { Shot } from './render3d';

// ---- the hook: one unbroken take through keys -------------------------------------------------------------------------
type Key = { t: number; eye: V3; look: V3; fov: number; sharp: V3; lens: number; /** sun: compass angle and height, degrees */ az: number; el: number; soft: number; area: V3 };
const rig = (keys: Key[]): ((t: number) => Shot) => {
  const c = (f: (k: Key) => number) => curve(keys.map((k) => [k.t, f(k)] as const));
  const v = (f: (k: Key) => V3) => { const a = [0, 1, 2].map((i) => c((k) => f(k)[i])); return (t: number): V3 => [a[0](t), a[1](t), a[2](t)]; };
  const eye = v((k) => k.eye), look = v((k) => k.look), sharp = v((k) => k.sharp), area = v((k) => k.area), fov = c((k) => k.fov), lens = c((k) => k.lens), az = c((k) => k.az), el = c((k) => k.el), soft = c((k) => k.soft);
  return (t) => { const a = (az(t) * Math.PI) / 180, e = (el(t) * Math.PI) / 180; return { eye: eye(t), look: look(t), sharp: sharp(t), area: area(t), fov: fov(t), lens: lens(t), soft: soft(t), sun: [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)] }; };
};
/** Close on the famous page, up and back as the others rise, light sweeps by, back for the strike, along the fall, and
 *  into the slab that stands. */
export const hookShot = (c: Hook) => {
  const { hero, keeper, WAVE, scale: q } = chain(c.copies), hx = hero.x, hz = hero.z, page = (y: number, x = 0): V3 => [hx + x, y, hz + 0.03];
  const n: V3 = [Math.sin(keeper.yaw), 0, Math.cos(keeper.yaw)], side: V3 = [n[2], 0, -n[0]];
  const at = (f: number, s: number, y: number): V3 => [n[0] * f + side[0] * s, y, n[2] * f + side[2] * s]; // in front of the slab
  const z = (x: number, y: number, w: number): V3 => [x * q, y * q, w * q]; // the whole figure, whatever its size
  const land = c.tip + WAVE, s = Math.max(0.5, WAVE / 4.45), back = (c.strike ?? c.tip - 1.225) - 0.35, sweep = c.years !== null, leave = c.years ?? back - 1.725, a = sweep ? 0 : 360;
  const K = (t: number, eye: V3, look: V3, fov: number, sharp: V3, lens: number, az: number, el: number, area: V3, soft = 0.1): Key => ({ t, eye, look, fov, sharp, lens, az, el, soft, area });
  const near: V3 = [hx - 1, hz - 2, 6], all: V3 = [0.6 * q, 1.2 * q, 12.5 * Math.max(0.6, q)], mid: V3 = [0, 0, 6];
  return rig([
    K(0, [hx - 0.1, 0.74, hz + 1.62], [hx - 0.36, 0.67, hz], 30, page(0.75), 0.03, 40, 34, near),
    K(c.rise - 0.3, [hx - 0.62, 0.8, hz + 2.72], [hx - 0.7, 0.55, hz], 30, page(0.6), 0.03, 34, 35, near),
    K(c.rise + 1.0, [hx - 1.5, 3.4, hz + 6.6], [hx - 2.75, 0.8, hz - 3], 32, page(0.6), 0.03, 32, 36, [2 * q, 2 * q, 11]),
    K(c.rise + 2.6, z(4.6, 10.8, 20.0), z(0.9, 1.5, 1.2), 34, z(1, 0, 3), 0.05, 30, 37, all),
    K(leave, z(4.0, 11.8, 20.8), z(0.85, 1.6, 1.0), 34, z(1, 0, 3), 0.05, 28, 38, all),
    K(leave + 0.85, z(5.2, 7.0, 17.0), z(3.4, 0.6, 3.6), 33, z(3, 0, 4), 0.05, sweep ? -150 : 34, 34, all),
    K(back, [hx - 0.12, 0.86, hz + 1.62], [hx - 0.02, 0.7, hz], 31, page(0.72), 0.03, a - 318, 34, near),
    K(c.tip, [hx - 0.06, 0.88, hz + 1.42], [hx - 0.01, 0.69, hz], 31, page(0.72), 0.03, a - 322, 35, near),
    K(c.tip + 0.75 * s, [hx - 0.05, 1.75, hz + 1.5], [hx - 0.3, 0.1, hz - 3.2], 36, [hx, 0.3, hz - 1.6], 0.03, a - 324, 36, [4 * q, 2 * q, 10]),
    K(c.tip + 1.6 * s, z(5.6, 7.4, 9.8), z(0.9, 0, -1.6), 40, z(1, 0, 0), 0.04, a - 326, 38, all),
    K(c.tip + 2.6 * s, z(1.8, 9.6, 7.6), z(0.1, 0, -0.2), 40, [0, 0, 0], 0.04, a - 328, 40, all),
    K(land - 0.75 * s, at(3.6, 0.5, 2.5), [0.05, 0.4, 0], 36, at(0, 0, 0.6), 0.03, a - 330, 40, mid),
    K(land + 0.5, at(3.05, -0.72, 0.86), at(0, -0.62, 0.53), 32, at(0.06, 0, 0.6), 0.03, a - 332, 38, mid),
    K(c.dive, at(2.85, -0.66, 0.8), at(0, -0.6, 0.55), 32, at(0.06, 0, 0.6), 0.03, a - 333, 38, mid),
    K(c.end - 0.12, at(0.5, 0, 0.62), at(0, 0, 0.62), 32, at(0.06, 0, 0.6), 0.0, a - 334, 38, mid),
    K(c.end + 0.1, at(0.42, 0, 0.62), at(0, 0, 0.62), 32, at(0.06, 0, 0.6), 0.0, a - 334, 38, mid),
  ]);
};

// ---- the terminal: it lies on a dark floor like printed type, seen from above -------------------------------------------
// One cell is 0.1 wide. Columns run along +x, rows along +z, the camera looks down from +y.
export const CELL = { w: 19.2, h: 43, fs: 32 }, CW = 0.1, CH = (CW * CELL.h) / CELL.w, TALL = 0.05; // TALL: the slab's thickness
const FOV = 26, WIDE = Math.tan((FOV * Math.PI) / 360) * (16 / 9) * 2; // width in view per unit of distance
/** The row a track is on at second t. */
export const rowAt = (k: Track, t: number) => { let r = k[0][1]; for (const [s, y] of k) { if (s > t + 1e-6) break; r = y; } return r; };
/** Moves add up, so one may start before the last has settled. Width moves by ratio, and between moves the camera keeps
 *  closing in by `push` a second. Locks slide the picture along with text that scrolls. */
export const fly = (T: Terminal) => {
  const K = ['x', 'y', 'w', 'tilt', 'turn'] as const, from = T.view, last = { ...from }; let t0 = T.moves[0].at;
  const steps = T.moves.map((m) => { const d = {} as typeof from; for (const k of K) { const v = m.to[k] ?? last[k]; d[k] = k === 'w' ? Math.log(v / last.w) + T.push * (m.at - t0) : v - last[k]; last[k] = v; } t0 = m.at; return { ...m, d }; });
  const lock = (t: number) => { const l = T.locks.find((q) => t >= q.from - 0.5 / 60 && t < q.to - 0.5 / 60); return l ? rowAt(l.y, t) - l.y[0][1] : 0; };
  return (t: number): Shot => {
    const v = { ...from, y: from.y + lock(t), w: Math.log(from.w) - T.push * (t - T.moves[0].at) };
    for (const s of steps) {
      const p = E[s.ease ?? 'swoop'](Math.min(1, Math.max(0, (t - s.at) / s.len))); if (!p) continue;
      // on a long zoom the pan follows the picture's size, so the target stays in the frame all the way
      const L = s.d.w, big = Math.abs(L) > 2, q = !big ? p : L < 0 ? 1 - ((Math.exp(L * p) - Math.exp(L)) / (1 - Math.exp(L))) * (1 - p) : ((Math.exp(L * p) - 1) / (Math.exp(L) - 1)) * p;
      for (const k of K) v[k] += s.d[k] * (k === 'x' || k === 'y' ? q : p);
    }
    const w = Math.exp(v.w) * CW, d = w / WIDE, a = (Math.max(0.5, v.tilt) * Math.PI) / 180, r = (v.turn * Math.PI) / 180, X = v.x * CW, Z = v.y * CH;
    return { eye: [X + d * Math.sin(a) * Math.sin(r), TALL + d * Math.cos(a), Z + d * Math.sin(a) * Math.cos(r)], look: [X, TALL, Z], fov: FOV, sharp: [X, TALL, Z], lens: 0, sun: [-0.55, 1, -0.5], soft: 0.12, area: [X, Z, Math.max(0.6, Math.min(9, w * 0.8))] };
  };
};

// ---- the room: the camera circles a point, so whatever it looks at stays in the frame through every move -----------------
/** Moves add up here too. Distance moves by ratio; on a long pull back the pan follows the size of the picture. */
export const walk = ({ from, steps }: Room['camera']) => {
  const K = Object.keys(from) as (keyof Pose)[], last = { ...from } as Required<Pose>;
  const add = steps.map((s) => { const d = {} as Required<Pose>; for (const k of K) { const v = s.to[k] ?? last[k]; d[k] = k === 'dist' ? Math.log(v / last[k]) : v - last[k]; last[k] = v; } return { ...s, d }; });
  return (t: number): Shot => {
    const v = { ...from, dist: Math.log(from.dist) } as Required<Pose>; for (const s of add) { const p = span(t, s.at, s.len, s.ease ?? 'swoop'), L = s.d.dist, q = L > 2 ? ((Math.exp(L * p) - 1) / (Math.exp(L) - 1)) * p : p; if (p) for (const k of K) v[k] += s.d[k] * (k === 'x' || k === 'y' || k === 'z' ? q : p); }
    const h = (v.head * Math.PI) / 180, q = (v.down * Math.PI) / 180, D = Math.exp(v.dist), look: V3 = [v.x, v.y, v.z];
    const s = h + (from.sun === undefined ? 0.5 : (v.sun * Math.PI) / 180), e = ((from.high === undefined ? 36 : v.high) * Math.PI) / 180; // the sun stands behind the camera's right shoulder
    return { eye: [v.x + Math.sin(h) * Math.cos(q) * D, v.y + Math.sin(q) * D, v.z + Math.cos(h) * Math.cos(q) * D], look, fov: v.fov, sharp: look, lens: v.lens, sun: [Math.sin(s) * Math.cos(e), Math.sin(e), Math.cos(s) * Math.cos(e)], soft: 0.12, area: [v.x + Math.sin(h) * 1.2, v.z + Math.cos(h) * 1.2, v.area] };
  };
};
/** Looking at something that stands at `p` facing `yaw`: `turn` degrees off its front, aiming `x` along it and `y` up. */
export const facing = (p: { x: number; z: number; yaw: number }, dist: number, turn: number, x: number, y: number, down = 1): Partial<Pose> => ({ x: p.x + Math.cos(p.yaw) * x, y, z: p.z - Math.sin(p.yaw) * x, dist, head: (p.yaw * 180) / Math.PI + turn, down });
/** A place `x` to the right and `z` in front of a spot. */
export const local = (p: Spot, x: number, z = 0) => ({ x: p.x + Math.cos(p.yaw) * x + Math.sin(p.yaw) * z, z: p.z - Math.sin(p.yaw) * x + Math.cos(p.yaw) * z });
/** The way of the block: its moves add up like those of the camera. */
export const way = ({ from, moves }: { from: Body; moves: Walk[] }) => {
  const K = Object.keys(from) as (keyof Body)[], last = { ...from }, add = moves.map((m) => { const d = {} as Body; for (const k of K) { const v = m.to[k] ?? last[k]; d[k] = v - last[k]; last[k] = v; } return { ...m, d }; });
  return (t: number): Body => { const v = { ...from }; for (const m of add) { const p = span(t, m.at, m.len, m.ease ?? 'swoop'); if (p) for (const k of K) v[k] += m.d[k] * p; } return v; };
};
