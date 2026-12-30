// The hook's world: one famous page, hundreds of copies behind it that rise, stand and fall like dominoes, and the one
// slab that does not fall.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chain, KEEP, SLAB } from './chain';
import { ACCENT, font, GREY, PRINT, type Hook, type Page } from './plan';
import { paperMaterial, slab, stage, texture, type Scene3D } from './render3d';

const T0 = 212, LINE = 66, SIZE = 58; // title: first baseline, line height, size (page units: 720 x 1000)
type G = CanvasRenderingContext2D;

// Printed pages. Body text is greeked (grey rules), the way a layout is sketched: nothing is quoted, nothing is invented.
const body: Record<Page['kind'], (g: G, r: () => number, front: boolean, top: number, seed: number) => void> = {
  article: (g, r, front, top, seed) => {
    const rule = (x: number, y: number, w: number, h: number) => { g.beginPath(); g.roundRect(x, y, w, h, h / 2); g.fill(); };
    const fig = front || r() > 0.45, fy = front ? top + 34 : top + 60 + r() * 260, fh = front ? 210 : 150 + r() * 90, fc = front || r() > 0.5 ? 1 : 0;
    g.fillStyle = front ? '#bab8b0' : '#c9c7bf';
    for (const col of [0, 1]) for (let y = top; y < 930; y += front ? 17 : 21) { if (fig && col === fc && y > fy - 14 && y < fy + fh + 8) continue; if (front) rule(64 + col * 306, y, r() > 0.88 ? 90 + r() * 120 : 266 + r() * 20, 5.5); else g.fillRect(64 + col * 306, y, r() > 0.88 ? 90 + r() * 120 : 268 + r() * 18, 8); }
    if (!fig) return;
    const x0 = 64 + fc * 306; g.strokeStyle = front ? '#8d8b84' : '#a9a79f'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, fy); g.lineTo(x0, fy + fh); g.lineTo(x0 + 284, fy + fh); g.stroke();
    g.strokeStyle = front ? PRINT : '#a9a79f'; g.lineWidth = 3.5; g.lineJoin = 'round'; g.beginPath();
    for (let i = 0; i <= 60; i++) { const u = i / 60, v = front ? (u < 0.42 ? 0.02 : 0.02 + 0.62 * (1 - Math.exp(-(u - 0.42) * 38)) + 0.3 * (u - 0.42)) : Math.pow(u, 0.6 + seed * 0.15); const X = x0 + 6 + u * 270, Y = fy + fh - 8 - v * (fh - 24); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke();
  },
  mail: (g, r, front, top) => {
    const h = front ? 6.5 : 9, step = front ? 24 : 30; g.fillStyle = front ? '#bab8b0' : '#c9c7bf'; g.fillRect(64, top, 120 + r() * 60, h);
    for (let y = top + step * 1.7; y < 850; ) { const n = 2 + Math.floor(r() * 4); for (let i = 0; i < n && y < 850; i++, y += step) g.fillRect(64, y, i === n - 1 ? 150 + r() * 260 : 556 + r() * 36, h); y += step * 0.9; }
    g.fillRect(64, 896, 150, h); g.fillRect(64, 896 + step * 0.8, 96, h);
  },
  table: (g, r, front, top) => {
    const h = front ? 7 : 10, step = front ? 38 : 52; g.fillStyle = front ? '#8d8b84' : '#a9a79f'; for (const [x, w] of [[64, 110], [360, 70], [480, 60], [598, 58]]) g.fillRect(x, top, w, h);
    for (let y = top + step * 0.8; y < 930; y += step) { g.fillStyle = '#e4e2da'; g.fillRect(64, y - step * 0.36, 592, 2); g.fillStyle = front ? '#bab8b0' : '#c9c7bf'; g.fillRect(64, y, 130 + r() * 130, h); for (const right of [430, 540, 656]) { const w = 34 + r() * 40; g.fillRect(right - w, y, w, h); } }
  },
  code: (g, r, front, top) => {
    const h = front ? 7 : 10, step = front ? 23 : 30; let deep = 0;
    for (let y = top; y < 930; y += step) { if (r() < 0.12) continue; let x = 112 + deep * 34; g.fillStyle = '#dcdad2'; g.fillRect(64, y, 18, h); const n = 1 + Math.floor(r() * 4); for (let i = 0; i < n && x < 600; i++) { const w = Math.min(40 + r() * 130, 656 - x); g.fillStyle = r() > 0.72 ? '#8d8b84' : front ? '#bab8b0' : '#c9c7bf'; g.fillRect(x, y, w, h); x += w + 12; } deep = Math.max(0, Math.min(4, deep + (r() < 0.32 ? 1 : r() < 0.4 ? -1 : 0))); }
  },
};
/** The room the date in the corner needs, in pixels of the page. */
const dateWidth = (g: G, p: Page) => { const old = g.font, w = Math.max(...([[400, p.date], [600, p.after]] as const).map(([b, x]) => { g.font = font(25, b); return x ? g.measureText(x).width : 0; })); g.font = old; return w; };
export const sheet = (p: Page, seed: number, front = false) => {
  const k = front ? 3 : 1, c = document.createElement('canvas'); c.width = 720 * k; c.height = 1000 * k;
  const g = c.getContext('2d') as G; g.scale(k, k);
  let s = seed * 9301 + 49297; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 720, 1000);
  let fit = 1, lines = [] as { w: number; y: number }[], top = 0;
  if (front) {
    g.fillStyle = PRINT; g.font = font(25, 600); g.font = font(25 * Math.min(1, (592 - dateWidth(g, p) - 24) / g.measureText(p.brand).width), 600); g.fillText(p.brand, 64, 88); g.fillRect(64, 112, 592, 2.5);
    g.letterSpacing = '-1.6px'; g.font = font(SIZE, 600); fit = Math.min(1, 590 / Math.max(...p.title.map((l) => g.measureText(l).width)));
    g.font = font(SIZE * fit, 600); g.letterSpacing = `${-1.6 * fit}px`; lines = p.title.map((l, i) => { const y = T0 + i * LINE; g.fillText(l, 62, y); return { w: g.measureText(l).width, y: y - 17 * fit }; }); g.letterSpacing = '0px';
    const end = T0 + (p.title.length - 1) * LINE; if (p.small) { g.fillStyle = GREY; g.font = font(23, 400); g.fillText(p.small, 64, end + 45); }
    top = end + (p.small ? 76 : 46);
  } else { g.fillStyle = '#3a3a37'; const n = 1 + Math.floor(r() * 2); for (let i = 0; i <= n; i++) g.fillRect(64, 84 + i * 46, i === n ? 220 + r() * 260 : 520 + r() * 70, 24); top = 270 + r() * 40; }
  body[p.kind](g, r, front, top, seed);
  return { tex: texture(c), lines };
};

const out = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : (1 - Math.exp(-7 * p)) / (1 - Math.exp(-7)));
const M = new THREE.Matrix4(), A = new THREE.Matrix4(), B = new THREE.Matrix4();

// The date in the famous page's corner is its own small sheet: at the strike the old one slides up and away and the new
// one slides in.
const dateline = (parent: THREE.Object3D, p: Page, at: number) => {
  const c = document.createElement('canvas'), W = Math.max(8, Math.ceil(dateWidth(c.getContext('2d') as G, p)) + 6), H = 40, k = 4; c.width = W * k; c.height = H * k; const g = c.getContext('2d') as G, tex = texture(c); let last = -1; // as wide as the date: it must not cover the heading beside it
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W / 1000, H / 1000), paperMaterial(tex)); m.rotation.y = Math.PI; m.position.set(0.36 - (656 - W / 2) / 1000, 0.5 - 0.08, -SLAB.d / 2 - 0.0004); m.receiveShadow = true; parent.add(m);
  const line = (w: string, weight: number, color: string, dy: number) => { g.font = font(25, weight); g.fillStyle = color; g.fillText(w, W - g.measureText(w).width, 28 + dy); };
  return (t: number) => { const q = p.after ? out((t - at) / 0.62) : 0; if (q === last) return; last = q; g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); line(p.date ?? '', 400, GREY, -q * 44); if (p.after) line(p.after, 600, PRINT, (1 - q) * 44); tex.needsUpdate = true; };
};

export const loadHook = (c: Hook) => async (): Promise<Scene3D> => {
  await Promise.all([document.fonts.load(font(58, 600)), document.fonts.load(font(25, 400))]);
  const { N, stands, keeper, angles, riseAt } = chain(c.copies), scene = stage(), edge = paperMaterial(), geo = new RoundedBoxGeometry(SLAB.w, SLAB.h, SLAB.d, 3, 0.011);
  let lean = angles(-1);
  const place = (i: number, t: number) => {
    const p = stands[i], up = i === 0 ? out((t + 0.12) / 1.25) : out((t - c.rise - riseAt(i)) / 0.6);
    M.makeRotationY(p.yaw); M.setPosition(p.x, -(1 - up) * (SLAB.h + 0.02), p.z);
    A.makeTranslation(0, 0, SLAB.d / 2); B.makeRotationX(lean[i]); M.multiply(A).multiply(B); A.makeTranslation(0, SLAB.h / 2, -SLAB.d / 2); return M.multiply(A);
  };
  const KINDS = 5, kinds = Array.from({ length: KINDS }, (_, k) => {
    const ids = Array.from({ length: N }, (_, i) => i).filter((i) => i > 0 && (i * 7 + Math.floor(i / 3)) % KINDS === k), f = paperMaterial(sheet(c.page, k + 3).tex);
    const mesh = new THREE.InstancedMesh(geo, [edge, edge, edge, edge, f, f], ids.length); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh); return { mesh, ids };
  });
  const p0 = sheet(c.page, 1, true), hero = slab(SLAB.w, SLAB.h, SLAB.d, paperMaterial(p0.tex), edge); hero.matrixAutoUpdate = false; scene.add(hero);
  const strike = c.strike ?? 1e9, date = c.page.date ? dateline(hero, c.page, strike + 0.1) : null;
  const strokes = p0.lines.map((l, i) => { const m = new THREE.Mesh(new RoundedBoxGeometry(1, 0.0115, 0.007, 2, 0.003), new THREE.MeshLambertMaterial({ color: ACCENT })); m.castShadow = true; hero.add(m); return { m, x: 0.36 - 0.05, y: 0.5 - l.y / 1000, w: l.w / 1000 + 0.024, at: strike + i * 0.085 }; });
  // lifted so that its face, lit as it is when the camera dives into it, is exactly the accent colour of the next shot
  const keep = new THREE.Mesh(new RoundedBoxGeometry(KEEP.w, KEEP.h, KEEP.d, 4, 0.012), new THREE.MeshLambertMaterial({ color: new THREE.Color(ACCENT).multiplyScalar(1.058) })); keep.castShadow = keep.receiveShadow = true; keep.position.set(keeper.x, KEEP.h / 2, keeper.z); keep.rotation.y = keeper.yaw; scene.add(keep);
  return { scene, pose: (t) => {
    lean = angles(t - c.tip);
    for (const g of kinds) { g.ids.forEach((id, j) => g.mesh.setMatrixAt(j, place(id, t))); g.mesh.instanceMatrix.needsUpdate = true; }
    hero.matrix.copy(place(0, t)); hero.matrixWorldNeedsUpdate = true; date?.(t);
    for (const s of strokes) { const p = Math.min(1, Math.max(0, (t - s.at) / 0.22)), e = 1 - Math.pow(1 - p, 3); s.m.visible = e > 0; s.m.scale.x = Math.max(0.001, s.w * e); s.m.position.set(s.x - (s.w * e) / 2, s.y, -SLAB.d / 2 - 0.0025); }
    const up = out((t - c.rise - 1.2) / 0.8); keep.position.y = KEEP.h / 2 - (1 - up) * (KEEP.h + 0.02); keep.visible = up > 0;
  } };
};
