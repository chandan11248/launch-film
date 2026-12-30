// A picture with a clear ground becomes a thing one could touch: its outline is followed all round, and it is cut out of
// thick board, with its own colours on the front.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { texture } from '../render3d';

type P = [number, number];
type Ring = { p: P[]; area: number };
const area = (p: P[]) => p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + (x * b - a * y) / 2; }, 0);
const inside = ([x, y]: P, p: P[]) => { let on = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) on = !on; } return on; };

/** Every edge of the picture as a closed ring in pixels, y downwards; round solid parts with the clock, round holes against it. */
const rings = (v: (x: number, y: number) => number, W: number, H: number): Ring[] => {
  const next = new Map<number, number>(), at = new Map<number, P>(), T = 0, R = 1, B = 2, L = 3; // the four sides of a cell
  const way: number[][] = [[], [L, B], [B, R], [L, R], [R, T], [], [B, T], [L, T], [T, L], [T, B], [], [T, R], [R, L], [R, B], [B, L], []]; // the solid part always lies on the right
  for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
    const c = [v(x, y), v(x + 1, y), v(x + 1, y + 1), v(x, y + 1)], k = (c[0] >= 0.5 ? 8 : 0) + (c[1] >= 0.5 ? 4 : 0) + (c[2] >= 0.5 ? 2 : 0) + (c[3] >= 0.5 ? 1 : 0); if (!k || k === 15) continue;
    const id = (s: number) => (s === T ? (y * W + x) * 2 : s === B ? ((y + 1) * W + x) * 2 : s === L ? (y * W + x) * 2 + 1 : (y * W + x + 1) * 2 + 1), cut = (a: number, b: number) => (0.5 - a) / (b - a);
    const spot = (s: number): P => (s === T ? [x + cut(c[0], c[1]), y] : s === B ? [x + cut(c[3], c[2]), y + 1] : s === L ? [x, y + cut(c[0], c[3])] : [x + 1, y + cut(c[1], c[2])]), full = (c[0] + c[1] + c[2] + c[3]) / 4 >= 0.5;
    const go = k === 5 ? (full ? [L, T, R, B] : [L, B, R, T]) : k === 10 ? (full ? [T, R, B, L] : [T, L, B, R]) : way[k]; for (let i = 0; i < go.length; i += 2) { const a = id(go[i]); at.set(a, spot(go[i])); next.set(a, id(go[i + 1])); }
  }
  const out: Ring[] = []; for (const start of [...next.keys()]) { if (!next.has(start)) continue; const p: P[] = []; let e: number | undefined = start; while (e !== undefined && next.has(e)) { p.push(at.get(e) as P); const n: number = next.get(e) as number; next.delete(e); e = n; } if (p.length > 5) out.push({ p, area: area(p) }); }
  return out;
};
/** The same ring with fewer points: none is further than `e` from the old line. */
const plain = (p: P[], e: number): P[] => {
  const line = (a: number, z: number): P[] => { const [x, y] = p[a], [u, w] = p[z % p.length], l = Math.hypot(u - x, w - y) || 1e-9; let far = 0, k = -1; for (let i = a + 1; i < z; i++) { const d = Math.abs((p[i][0] - x) * (w - y) - (p[i][1] - y) * (u - x)) / l; if (d > far) { far = d; k = i; } } return far > e ? [...line(a, k), ...line(k, z)] : [p[a]]; };
  let m = 0, far = 0; p.forEach(([x, y], i) => { const d = Math.hypot(x - p[0][0], y - p[0][1]); if (d > far) { far = d; m = i; } }); return [...line(0, m), ...line(m, p.length)];
};

/** The mark, `w` wide and `h` high, standing on y = 0 and `deep` thick. */
export const relief = (img: HTMLImageElement, w: number, h: number, deep: number) => {
  const N = 1000, k = N / Math.max(img.width, img.height), W = Math.round(img.width * k), H = Math.round(img.height * k), M = 3, c = document.createElement('canvas'); c.width = W + 2 * M; c.height = H + 2 * M; const g = c.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D; g.imageSmoothingQuality = 'high'; g.drawImage(img, M, M, W, H);
  const d = g.getImageData(0, 0, c.width, c.height).data, all = rings((x, y) => d[(y * c.width + x) * 4 + 3] / 255, c.width, c.height).filter((r) => Math.abs(r.area) > 14).map((r) => ({ ...r, p: plain(r.p, 0.22) })).filter((r) => r.p.length > 2);
  const to = (p: P[]) => p.map(([x, y]) => new THREE.Vector2(((x + 0.5 - M) / W - 0.5) * w, (1 - (y + 0.5 - M) / H) * h)), solid = all.filter((r) => r.area > 0).sort((a, b) => a.area - b.area), shapes = solid.map((r) => ({ r, s: new THREE.Shape(to(r.p)) }));
  for (const hole of all.filter((r) => r.area < 0)) shapes.find(({ r }) => r.area > -hole.area && inside(hole.p[0], r.p))?.s.holes.push(new THREE.Path(to(hole.p)));
  const edge = 0.009, geo = toCreasedNormals(new THREE.ExtrudeGeometry(shapes.map((x) => x.s), { depth: deep - 2 * edge, bevelEnabled: true, bevelThickness: edge, bevelSize: edge, bevelOffset: -edge, bevelSegments: 2, curveSegments: 1 }).translate(0, 0, -deep / 2 + edge), 0.7), at = geo.getAttribute('position'), to_ = geo.getAttribute('normal'), uv = new Float32Array(at.count * 2); for (let i = 0; i < at.count; i += 3) if (at.getZ(i) === at.getZ(i + 1) && at.getZ(i) === at.getZ(i + 2)) for (let j = i; j < i + 3; j++) to_.setXYZ(j, 0, 0, Math.sign(at.getZ(i))); // its flat front stays flat for the light
  for (let i = 0; i < at.count; i++) uv.set([at.getX(i) / w + 0.5, at.getY(i) / h], i * 2); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  // its colours run on a little beyond its edge, so that no edge is torn
  const q = document.createElement('canvas'); q.width = img.width; q.height = img.height; const f = q.getContext('2d') as CanvasRenderingContext2D; for (const o of [14, 9, 5, 2]) for (let i = 0; i < 12; i++) f.drawImage(img, Math.cos((i * Math.PI) / 6) * o, Math.sin((i * Math.PI) / 6) * o); f.drawImage(img, 0, 0); const x = texture(q);
  const m = new THREE.Mesh(geo, [new THREE.MeshLambertMaterial({ map: x, emissive: '#ffffff', emissiveMap: x, emissiveIntensity: 0.1 }), new THREE.MeshLambertMaterial({ map: x, color: '#c4c2bc', emissive: '#ffffff', emissiveIntensity: 0.012 })]); m.castShadow = m.receiveShadow = true; return m;
};
