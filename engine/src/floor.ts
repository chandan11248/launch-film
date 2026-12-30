// The room's floor plan: screens stand along one arc, pictures along a second one inside it, and the slab where a dot
// could be. When the product's logo is made of two such strokes and a dot, the logo itself is the floor plan, and seen
// from above the room is the mark.
import { parsePath, reduceInstructions } from '@remotion/paths';
import type { Logo } from './plan';

export type Pt = { x: number; z: number };
export type Place = Pt & { yaw: number };
export const S = 0.77; // world units per logo unit; a logo is laid out on a 32 x 32 grid
export const SCREEN = { w: 3.4, h: 2.15, d: 0.05 }, ART = 1.24, KEEP = { w: 0.56, h: 1.12, d: 0.12 };
export const ARCS: [string, string] = ['M6 24C6 13 13 7 22 7', 'M10 26C14 19 19 15 26 14'], SLAB_AT: [number, number] = [24, 10];
export const toWorld = (x: number, y: number): Pt => ({ x: (x - 16) * S, z: (y - 16) * S });
type Piece = { at: (t: number) => readonly [number, number]; n: number };
const pieces = (d: string): Piece[] => {
  let x = 0, y = 0, x0 = 0, y0 = 0; const out: Piece[] = [], line = (a: number, b: number, c: number, e: number) => { if (Math.hypot(c - a, e - b) > 1e-6) out.push({ n: 1, at: (t) => [a + (c - a) * t, b + (e - b) * t] }); };
  for (const i of reduceInstructions(parsePath(d))) {
    if (i.type === 'M') { x = x0 = i.x; y = y0 = i.y; } else if (i.type === 'L') { line(x, y, i.x, i.y); x = i.x; y = i.y; } else if (i.type === 'Z') { line(x, y, x0, y0); x = x0; y = y0; }
    else if (i.type === 'C') { const p = [[x, y], [i.cp1x, i.cp1y], [i.cp2x, i.cp2y], [i.x, i.y]], f = (t: number, k: number) => { const u = 1 - t; return u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]; }; out.push({ n: 600, at: (t) => [f(t, 0), f(t, 1)] }); x = i.x; y = i.y; }
  }
  return out;
};
const known = new Map<string, { steps: { p: Piece; i: number }[]; L: number[] }>();
const measure = (d: string) => {
  let m = known.get(d); if (m) return m; m = { steps: [], L: [0] };
  for (const p of pieces(d)) { let a = p.at(0); for (let i = 1; i <= p.n; i++) { const b = p.at(i / p.n); m.steps.push({ p, i }); m.L.push(m.L[m.L.length - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); a = b; } }
  if (!m.steps.length) throw new Error(`This logo stroke has no length: ${d}`); known.set(d, m); return m;
};
/** Point, direction and the normal to the right of it at a share (0..1) of a path's length. */
export const along = (d: string, share: number) => {
  const { steps, L } = measure(d), n = steps.length, want = Math.min(1, Math.max(0, share)) * L[n]; let k = 1; while (k < n && L[k] < want) k++;
  const { p, i } = steps[k - 1], t = (i - 1 + (want - L[k - 1]) / (L[k] - L[k - 1] || 1)) / p.n, e = 1e-3, q = p.at(t), b = p.at(Math.min(1, t + e)), a = p.at(Math.max(0, t - e)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dir = { x: (b[0] - a[0]) / l, z: (b[1] - a[1]) / l };
  return { ...toWorld(q[0], q[1]), dir, n: { x: -dir.z, z: dir.x }, length: L[n] * S };
};
/** Shares of the main arc where n screens stand, from the slab's end back to the start. */
export const shares = (n: number) => { const wide = n > 2 ? 0.8 : 0.4; // two screens stand closer, or the camera would see nothing on its way from one to the other
  return n === 1 ? [0.5] : Array.from({ length: n }, (_, i) => +(0.5 + wide / 2 - (wide * i) / (n - 1)).toFixed(4));
};
export const floor = (logo: Logo, screens: number, pictures: number) => {
  const put = (d: string, s: number): Place => { const p = along(d, s); return { x: p.x, z: p.z, yaw: Math.atan2(p.n.x, p.n.z) }; }, [main, second] = logo.arcs, len = along(second, 0.5).length;
  return {
    screens: shares(screens).map((s) => put(main, s)),
    pictures: Array.from({ length: pictures }, (_, i) => put(second, 0.5 + ((i - (pictures - 1) / 2) * 1.5) / len)),
    slab: logo.dot ? toWorld(logo.dot[0], logo.dot[1]) : toWorld(...SLAB_AT),
  };
};
/** `n + 1` points along a path in world units, and a unit normal at each, for drawing its stroke. */
export const trail = (d: string, n: number) => Array.from({ length: n + 1 }, (_, i) => along(d, i / n));
