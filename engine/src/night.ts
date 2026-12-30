// The terminal's world: the recorded screen lies on a dark floor like printed type, and the slab is its cursor. The slab
// follows the real cursor key by key, and leaves it to cover what matters, like a highlighter.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { staticFile } from 'remotion';
import { CELL, CH, CW, fly, rowAt, TALL } from './camera';
import { cursorAt, type Cast } from './cast';
import { mix } from './colour';
import { E, ramp } from './ease';
import { monoFonts, paint } from './paint';
import { ACCENT, FPS, LABEL, NIGHT, type Terminal } from './plan';
import { stage, type Scene3D, type Shot } from './render3d';

const FREE = 0.35; // seconds the slab takes back to the cursor
export const loadNight = (T: Terminal, from: number, to: number) => async (): Promise<Scene3D> => {
  const names = [...new Set(T.reels.map((r) => r.cast))], files = await Promise.all(names.map((n) => fetch(staticFile(`casts/${n}.json`)).then((r) => r.json() as Promise<Cast>))); await monoFonts();
  const casts = Object.fromEntries(names.map((n, i) => [n, files[i]])), shot = fly(T);
  const reelAt = (t: number) => { let r = T.reels[0]; for (const x of T.reels) if (x.at <= t + 1e-6) r = x; return { cast: casts[r.cast], t: r.t0 + Math.max(0, t - r.at) * r.speed }; };
  const blur = (t: number) => { let b = 0; for (const [a, z, c, d] of T.blur) b = Math.max(b, 0.34 * ramp(t, a, z) * (1 - ramp(t, c, d))); return b; };
  const focus = (t: number) => { const f = T.focus.find((q) => t >= q.from && t < q.to); return f ? ([f.row.reduce((y, [s, q]) => (s <= t ? q : y), f.row[0][1]), (f.amount ?? 0.91) * ramp(t, f.from, f.from + 0.4)] as const) : ([0, 0] as const); };
  const scene = stage(NIGHT), ink = document.createElement('canvas'), soft = document.createElement('canvas'), W = 2880;
  const picture = (c: HTMLCanvasElement) => { const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.generateMipmaps = false; x.minFilter = THREE.LinearFilter; x.anisotropy = 16; return x; };
  const tex = picture(soft), sheet = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: tex })); sheet.receiveShadow = true; sheet.position.y = 0.0004; scene.add(sheet);
  const body = new THREE.Mesh(undefined, new THREE.MeshLambertMaterial({ color: ACCENT })); body.castShadow = body.receiveShadow = true; scene.add(body);
  const label = document.createElement('canvas'), ltex = picture(label), top = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: ltex })); scene.add(top);

  // The slab's path: it follows the recorded cursor with a very short lag, so every keystroke is a small push.
  const DT = 1 / 240, count = Math.ceil((to - from) / DT) + 1, path = new Float32Array(count * 3);
  { let x = -1, y = 0; for (let i = 0; i < count; i++) {
    const t = from + i * DT, r = reelAt(t), [cx, cy] = cursorAt(r.cast, r.t), k = 1 - Math.exp(-DT / 0.022);
    if (x < 0 || T.cuts.some((c) => t >= c && t - DT < c)) { x = cx; y = cy; } x += (cx - x) * k; y += (cy - y) * k; let a = x, b = y, w = 1;
    for (const m of T.marks) { const cut = T.cuts.some((c) => Math.abs(c - m.until) < 0.02), free = cut ? (t < m.until ? 1 : 0) : 1 - E.glide(Math.min(1, Math.max(0, (t - m.until) / FREE))), p = E.glide(Math.min(1, Math.max(0, (t - m.at) / m.len))) * free, q = Math.min(1, Math.max(0, (t - m.at - m.len * 0.45) / (m.len * 0.55))); a += (m.x - a) * p; b += (rowAt(m.y, t) - b) * p; w += (m.n - w) * p * q * q * (3 - 2 * q); }
    path.set([a, b, w], i * 3);
  } }
  const slabAt = (t: number) => { const f = Math.min(count - 1.001, Math.max(0, (t - from) / DT)), i = Math.floor(f), u = f - i; return [0, 1, 2].map((k) => path[i * 3 + k] * (1 - u) + path[i * 3 + 3 + k] * u); };

  /** The cells the camera can see at an instant, a little generous. */
  const seen = (s: Shot, cast: Cast) => {
    const cam = new THREE.PerspectiveCamera(s.fov * 1.06, 16 / 9, 0.01, 400); cam.position.set(...s.eye); cam.lookAt(...s.look); cam.updateMatrixWorld(true);
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const d = new THREE.Vector3(u, v, 0.5).unproject(cam).sub(cam.position).normalize(), k = d.y < -0.02 ? -cam.position.y / d.y : 400, p = cam.position.clone().addScaledVector(d, k); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
    return [Math.max(-1, x0 / CW), Math.min(cast.cols + 1, x1 / CW), Math.max(-0.5, z0 / CH), Math.min(cast.rows + 0.5, z1 / CH)] as const;
  };
  const marked = (t: number) => T.marks.find((q) => t >= q.at && t < q.until + 0.4);
  // when the way out leads into marked words, the letters melt into the block, so that the cut falls inside plain colour
  const last = to - 0.2, melt = (t: number) => (marked(last) ? ramp(t, last - 0.6, last - 0.1) : 0);
  let drawn = -1;
  const repaint = (f: number) => {
    const t = f / FPS, r = reelAt(t), [x0, x1, y0, y1] = seen(shot(t), r.cast); sheet.visible = x1 > x0 && y1 > y0;
    if (sheet.visible) {
      const uw = (x1 - x0) * CELL.w, uh = (y1 - y0) * CELL.h, k = Math.min(W / uw, 2600 / uh, 40), w = Math.max(2, Math.round(uw * k)), h = Math.max(2, Math.round(uh * k)), [row, amount] = focus(t), B = blur(t);
      for (const c of [ink, soft]) if (c.width !== w || c.height !== h) { c.width = w; c.height = h; if (c === soft) tex.dispose(); }
      const g = ink.getContext('2d') as CanvasRenderingContext2D; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = NIGHT; g.fillRect(0, 0, w, h); g.setTransform(k, 0, 0, k, -x0 * CELL.w * k, -y0 * CELL.h * k);
      paint(g, r.cast, T, r.t, Math.floor(y0), Math.ceil(y1), { alpha: (y) => (Math.abs(y - row) < 0.5 ? 1 : 1 - amount) });
      const s = soft.getContext('2d') as CanvasRenderingContext2D; s.filter = B > 0.01 ? `blur(${(B * CELL.h * k).toFixed(2)}px)` : 'none'; s.fillStyle = NIGHT; s.fillRect(0, 0, w, h); s.drawImage(ink, 0, 0); s.filter = 'none';
      sheet.scale.set((x1 - x0) * CW, 1, (y1 - y0) * CH); sheet.position.set(((x0 + x1) / 2) * CW, 0.0004, ((y0 + y1) / 2) * CH); tex.needsUpdate = true;
    }
    // the text the slab lies on, for the longest stretch it will cover
    const [x, y, wide] = slabAt(t), m = wide > 1.2 ? marked(t) : undefined; top.visible = !!m;
    if (m) {
      const k = 4, w = Math.round(m.n * CELL.w * k), h = Math.round(CELL.h * k); if (label.width !== w || label.height !== h) { label.width = w; label.height = h; ltex.dispose(); }
      const g = label.getContext('2d') as CanvasRenderingContext2D; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = ACCENT; g.fillRect(0, 0, w, h);
      const my = rowAt(m.y, t); if (Math.abs(y - my) < 0.6) { g.setTransform(k, 0, 0, k, -x * CELL.w * k, -my * CELL.h * k); paint(g, r.cast, T, r.t, my, my, { ink: mix(LABEL, ACCENT, melt(t)) }); } ltex.needsUpdate = true;
    }
  };
  return { scene, pose: (t) => {
    const f = Math.round(t * FPS); if (f !== drawn) { drawn = f; repaint(f); }
    const [x, y, w] = slabAt(t); body.geometry.dispose(); body.geometry = new RoundedBoxGeometry(w * CW, TALL, CH * 0.94, 3, 0.009);
    body.position.set((x + w / 2) * CW, TALL / 2 + 0.0006, (y + 0.5) * CH); const m = marked(t);
    if (top.visible && m) { const inset = 0.006, W2 = w * CW - inset * 2, u0 = inset / (m.n * CW), u1 = (w * CW - inset) / (m.n * CW), v = inset / CH + 0.03; top.scale.set(W2, 1, CH * (1 - 2 * v)); top.position.set((x + w / 2) * CW, TALL + 0.0008, (y + 0.5) * CH); ltex.repeat.set(u1 - u0, 1 - 2 * v); ltex.offset.set(u0, v); }
  } };
};
