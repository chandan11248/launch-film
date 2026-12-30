// What the scenes of the stage are made of: printed cards, letters that stand, fields of many equal things, drawn lines.
import * as THREE from 'three';
import { PRINTS } from './layout';
import { lum, readable } from '../colour';
import { span } from '../ease';
import { ACCENT, font, INK, LABEL, PAPER, PRINT, TYPE, type Body, type Print } from '../plan';
import { paperMaterial, slab, texture } from '../render3d';

export type G = CanvasRenderingContext2D;
export type Kit = { o: THREE.Group; img: Record<string, HTMLImageElement>; /** the block, seen from this scene's own spot */ body: (t: number) => Body; edge: THREE.Material };
export const DARK = lum(PAPER) < 0.2, ON_WHITE = readable(ACCENT, '#ffffff', 3), SOFT = '#77756d';
/** Comes up at `up`, goes at `out`. */
export const stay = (t: number, up: number, out: number, len = 0.8, off = 0.45) => span(t, up, len, 'arrive') - span(t, out, off, 'smooth');

// ---- print: one unit of the world is 1000 points on a picture ------------------------------------------------------------------------
export const painted = (w: number, h: number, draw: (g: G) => void, k = 0.42) => { const c = document.createElement('canvas'); c.width = Math.round(w * 1000 * k); c.height = Math.round(h * 1000 * k); const g = c.getContext('2d') as G; g.scale(k, k); draw(g); return texture(c); };
const track = (size: number, k = -0.03) => `${(k + TYPE.track) * size}px`;
export const wide = (g: G, s: string, size: number, weight: number) => { g.font = font(size, weight); g.letterSpacing = track(size); return g.measureText(s).width; };
export const write = (g: G, s: string, x: number, y: number, size: number, weight: number, color: string) => { const w = wide(g, s, size, weight); g.fillStyle = color; g.fillText(s, x, y); return w; };
/** Breaks a text into lines of at most `w` points. */
export const wrap = (g: G, s: string, w: number, size: number, weight: number) => { const out: string[] = []; for (const x of s.split(/\s+/)) { const l = out[out.length - 1]; if (l !== undefined && wide(g, `${l} ${x}`, size, weight) <= w) out[out.length - 1] = `${l} ${x}`; else out.push(x); } return out; };
/** The largest size at which a text fits into a box, in at most `lines` lines. */
export const fitted = (g: G, s: string, w: number, max: number, lines: number, weight: number) => { let size = max; for (;;) { const l = wrap(g, s, w, size, weight); if ((l.length <= lines && l.every((x) => wide(g, x, size, weight) <= w)) || size < max * 0.3) return { l, size }; size *= 0.94; } };
const cover = (g: G, i: HTMLImageElement, x: number, y: number, w: number, h: number) => { const k = Math.max(w / i.width, h / i.height), a = w / k, b = h / k; g.drawImage(i, (i.width - a) / 2, (i.height - b) * 0.32 /* faces are in the upper half */, a, b, x, y, w, h); };
/** Small drawings of the block's colour for cards without a picture: plain shapes, one for each card. */
const EMBLEM: ((g: G, s: number) => void)[] = [
  (g, s) => { g.beginPath(); g.arc(s / 2, s / 2, s / 2, 0, 7); g.fill(); g.fillStyle = PRINT; g.beginPath(); g.arc(s * 1.18, s / 2, s * 0.18, 0, 7); g.fill(); },
  (g, s) => { for (let i = 0; i < 4; i++) { g.fillStyle = i === 2 ? PRINT : ON_WHITE; g.fillRect(0, s * i * 0.27, s * [1.3, 0.8, 1.05, 0.5][i], s * 0.17); } },
  (g, s) => { g.lineWidth = s * 0.17; g.strokeStyle = ON_WHITE; g.beginPath(); g.arc(s / 2, s / 2, s * 0.415, 0, 7); g.stroke(); g.fillStyle = PRINT; g.beginPath(); g.arc(s / 2, s / 2, s * 0.15, 0, 7); g.fill(); },
  (g, s) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { g.fillStyle = i === 2 && j === 0 ? PRINT : ON_WHITE; g.beginPath(); g.arc(s * (0.14 + 0.36 * i), s * (0.14 + 0.36 * j), s * 0.13, 0, 7); g.fill(); } },
  (g, s) => { g.beginPath(); g.moveTo(0, s); g.arc(s / 2, s / 2, s / 2, Math.PI, 0); g.lineTo(s, s); g.closePath(); g.fill(); g.fillStyle = '#fdfcfa'; g.beginPath(); g.moveTo(s * 0.3, s); g.arc(s / 2, s * 0.62, s * 0.2, Math.PI, 0); g.lineTo(s * 0.7, s); g.closePath(); g.fill(); g.fillStyle = PRINT; g.fillRect(s * 1.12, s * 0.62, s * 0.17, s * 0.38); },
  (g, s) => { for (let i = 0; i < 4; i++) { g.fillStyle = i === 3 ? PRINT : ON_WHITE; g.fillRect(s * 0.3 * i, s * (0.75 - 0.25 * i), s * 0.21, s * (0.25 + 0.25 * i)); } },
];
/** The other sides of cards that turn: the colour of the film, and one large word on each, all of one size. */
export const backs = (all: (string | undefined)[], w: number, h: number, k?: number) => {
  const W = w * 1000, H = h * 1000, m = Math.min(W, H) * 0.105, u = Math.min(W / 2.5, H / 1.3), g0 = document.createElement('canvas').getContext('2d') as G, size = Math.min(...all.map((s) => (s ? fitted(g0, s, W - 2 * m, u * 0.52, 3, TYPE.strong).size : 1e9)));
  return all.map((s) => (s ? painted(w, h, (g) => { g.fillStyle = ACCENT; g.fillRect(0, 0, W, H); let y = H - m; for (const l of wrap(g, s, W - 2 * m, size, TYPE.strong).reverse()) { write(g, l, m - size * 0.03, y - size * 0.18, size, TYPE.strong, LABEL); y -= size * 1.04; } }, k) : undefined));
};
/** A sign with a picture on it, whole and uncovered; the date stands beside it, or at the end of the line with the name. */
const shown = (p: Print, w: number, h: number, img: HTMLImageElement) => painted(w, h, (g) => {
  const W = w * 1000, H = h * 1000, M = PRINTS.margin * 1000, u = Math.min(W / 2.5, H / 1.3), bare = !p.name && !p.text, z = Math.min((W - 2 * M) / img.width, (bare ? H - 2 * M : H * 0.62) / img.height), iw = img.width * z, ih = img.height * z, x = bare ? (W - iw) / 2 : M, side = W - iw - 3 * M; let room = W - 2 * M;
  g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, W, H); g.imageSmoothingQuality = 'high'; g.drawImage(img, x, M, iw, ih); g.strokeStyle = 'rgba(20,20,19,0.16)'; g.lineWidth = 3; g.strokeRect(x, M, iw, ih);
  const text = p.text ? fitted(g, p.text, W - 2 * M, u * 0.15, 2, TYPE.light) : null, foot = H - M * 0.95 - (text ? text.l.length * text.size * 1.24 + u * 0.03 : 0); if (text) text.l.forEach((l, i) => write(g, l, M, H - M * 0.95 - (text.l.length - 1 - i) * text.size * 1.24 - text.size * 0.16, text.size, TYPE.light, SOFT));
  if (p.date && side > W * 0.24) { const d = fitted(g, p.date, side, u * 0.24, 2, TYPE.weight); d.l.forEach((l, i) => write(g, l, M * 2 + iw, M + d.size * (0.74 + i * 1.06), d.size, TYPE.weight, ON_WHITE)); } else if (p.date) { const q = u * 0.16, d = wide(g, p.date, q, TYPE.weight); write(g, p.date, W - M - d, foot - q * 0.3, q, TYPE.weight, ON_WHITE); room -= d + M; }
  if (p.name) { const n = fitted(g, p.name, room, u * 0.27, foot - M - ih > u * 0.62 ? 2 : 1, TYPE.strong); n.l.forEach((l, i) => write(g, l, M - n.size * 0.03, foot - (n.l.length - 1 - i) * n.size * 1.02 - n.size * 0.18, n.size, TYPE.strong, PRINT)); }
}, 0.9);
/** A card: a picture on top if there is one, then date, name and a few words, like the label of an exhibit. */
export const label = (p: Print, w: number, h: number, img?: HTMLImageElement, k?: number, emblem?: number) => img && w > h ? shown(p, w, h, img) : painted(w, h, (g) => {
  const W = w * 1000, H = h * 1000, m = Math.min(W, H) * 0.105, u = Math.min(W / 2.5, H / 1.3); g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, W, H); if (img) cover(g, img, 0, 0, W, H * (p.name || p.text ? 0.64 : 1));
  const text = p.text ? fitted(g, p.text, W - 2 * m, u * 0.15, 3, TYPE.light) : null, named = (size: number) => fitted(g, p.name!, W - 2 * m, size, text ? 2 : 3, TYPE.strong), room = H - 2 * m - (text ? text.l.length * text.size * 1.28 + u * 0.05 : 0) - (p.date ? u * 0.27 : 0); let y = H - m, name = p.name ? named(u * (img ? 0.27 : 0.4)) : null;
  if (name && !img) for (let size = name.size; name.l.length * name.size * 1.04 > room && size > u * 0.2; name = named(size)) size *= 0.94; // a long name leaves the date its place
  if (text) for (const l of [...text.l].reverse()) { write(g, l, m, y - text.size * 0.2, text.size, TYPE.light, SOFT); y -= text.size * 1.28; } if (text && name) y -= u * 0.05;
  if (name) for (const l of [...name.l].reverse()) { write(g, l, m - name.size * 0.03, y - name.size * 0.18, name.size, TYPE.strong, PRINT); y -= name.size * 1.04; }
  if (emblem !== undefined && !img && !p.date) { g.save(); g.translate(m, m * 1.05); g.fillStyle = ON_WHITE; EMBLEM[emblem % EMBLEM.length](g, Math.min(W * 0.36, y - m * 2)); g.restore(); }
  if (p.date) { if (img) { const s = u * 0.15, x = wide(g, p.date, s, TYPE.weight); g.fillStyle = '#fdfcfa'; g.fillRect(m * 0.6, m * 0.6, x + m * 0.8, s * 1.7); write(g, p.date, m, m * 0.6 + s * 1.2, s, TYPE.weight, ON_WHITE); } else write(g, p.date, m, m + u * 0.13, u * 0.17, TYPE.weight, ON_WHITE); }
}, k);
/** Words that stand in the air, one plane, their lower edge at y = 0. They turn to nobody: the scene places them. */
export const sign = (s: string, size: number, color = INK, weight = TYPE.weight, align: 'left' | 'center' = 'center') => {
  const g0 = document.createElement('canvas').getContext('2d') as G, z = size * 1000, w = wide(g0, s, z, weight) / 1000 + size * 0.2, h = size * 1.3, tex = painted(w, h, (g) => write(g, s, z * 0.1, z * 0.98, z, weight, color), Math.min(1, 260 / z) * 0.9);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(align === 'left' ? w / 2 - size * 0.1 : 0, h / 2 - size * 0.32, 0), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); return m;
};
/** A standing card with a printed front, and a back if one is given. */
export const board = (w: number, h: number, d: number, front: THREE.Texture | null, k: Kit, back?: THREE.Texture) => { const m = slab(w, h, d, k.edge, k.edge, 0.012), f = m.material as THREE.Material[]; if (front) f[4] = new THREE.MeshLambertMaterial({ map: front }); if (back) f[5] = new THREE.MeshLambertMaterial({ map: back }); k.o.add(m); return m; };

// ---- letters that stand: outlines of the typeface, cut out of thick paper --------------------------------------------------------------
/** Shapes from an outline "M x y L x y Q cx cy x y C ...", in em, y upwards. */
const shapes = (d: string) => { const p = new THREE.ShapePath(), n = d.split(' '); for (let i = 0; i < n.length; ) { const c = n[i++], a = n.slice(i, (i += { M: 2, L: 2, Q: 4, C: 6 }[c] ?? 0)).map(Number); if (c === 'M') p.moveTo(a[0], a[1]); else if (c === 'L') p.lineTo(a[0], a[1]); else if (c === 'Q') p.quadraticCurveTo(a[0], a[1], a[2], a[3]); else if (c === 'C') p.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]); } return p.toShapes(); };
export const letters = (d: string, front: THREE.Material, side: THREE.Material, depth = 0.17) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shapes(d), { depth, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.004, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, -depth / 2), [front, side]); m.castShadow = m.receiveShadow = true; return m; };

// ---- fields of many equal things ---------------------------------------------------------------------------------------------------------
export const many = (o: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[], n: number) => {
  const m = new THREE.InstancedMesh(geo, mat, Math.max(1, n)), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = n; o.add(m);
  return { m, put: (i: number, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) => m.setMatrixAt(i, M.compose(p.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), s.set(sx, sy, sz))), done: () => { m.instanceMatrix.needsUpdate = true; } };
};

// ---- a line on the floor that the block draws while it moves -------------------------------------------------------------------------------
export const drawn = (k: Kit, [a, z]: [number, number], color: string, width = 0.05, y = 0.004, path: (t: number) => { x: number; z: number } = k.body) => {
  const N = Math.max(2, Math.ceil((z - a) * 120)), pts: [number, number][] = []; for (let i = 0; i <= N; i++) { const b = path(a + (i / N) * (z - a)); pts.push([b.x, b.z]); }
  const v = new Float32Array((N + 1) * 6), idx: number[] = []; let nx = 0, nz = 1; pts.forEach(([x, q], i) => { const [u, w] = pts[Math.min(N, i + 1)], [c, d] = pts[Math.max(0, i - 1)], l = Math.hypot(u - c, w - d); if (l > 1e-6) { nx = -(w - d) / l; nz = (u - c) / l; } v.set([x + (nx * width) / 2, y, q + (nz * width) / 2, x - (nx * width) / 2, y, q - (nz * width) / 2], i * 6); if (i) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1); });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(v, 3)); geo.setIndex(idx); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })); m.frustumCulled = false; k.o.add(m);
  return (t: number) => { const f = Math.min(1, Math.max(0, (t - a) / (z - a))); m.visible = f > 0; geo.setDrawRange(0, 6 * Math.floor(f * N)); };
};
export const white = () => paperMaterial();
