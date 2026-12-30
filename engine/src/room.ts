// The app's world: real screens stand on the floor plan of the logo. Screens rise from the floor, words rise from behind
// each screen's top edge, pictures turn from before to after, and in the end the plan is inked in and becomes the mark.
import * as THREE from 'three';
import { staticFile } from 'remotion';
import { E, span } from './ease';
import { way } from './camera';
import { ART, floor, KEEP, S, SCREEN, shares, toWorld, trail } from './floor';
import { ACCENT, font, FPS, INK, PRINT, TYPE, type Change, type Room, type Screen, type Word } from './plan';
import { paperMaterial, slab, stage, texture, type Scene3D } from './render3d';
import { loadStage } from './stage';

type Img = HTMLImageElement;
type G = CanvasRenderingContext2D;
const W = 2040, H = 1290; // a screen's picture
const load = (src: string) => new Promise<Img>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(`cannot load public/${src}`)); i.src = staticFile(src); });

// ---- what a screen shows at an instant: pictures of the real app, and the changes between them ----------------------------
const whole = (g: G, i: Img) => { const h = (i.height * W) / i.width; if (h < H * 0.99) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); } g.drawImage(i, 0, 0, W, Math.abs(h / H - 1) < 0.01 ? H : h); };
const change: Record<Change['how'], (g: G, t: number, c: Change, i: Img) => void> = {
  cut: (g, t, c, i) => { if (t > c.t) whole(g, i); },
  panel: (g, t, c, i) => {
    const p = span(t, c.t, c.len, 'arrive'), w = (1 - c.x) * W, x = W - w * p; if (!p || w * p < 1) return;
    g.save(); g.shadowColor = 'rgba(20,20,19,0.16)'; g.shadowBlur = 60; g.fillStyle = '#f4f3ef'; g.fillRect(x, 0, W, H); g.restore();
    g.drawImage(i, c.x * i.width, 0, ((w * p) / W) * i.width, i.height, x, 0, w * p, H);
  },
  drag: (g, t, c, i) => {
    const p = span(t, c.t, c.len, 'hand'), x = c.x + (c.x1 - c.x) * p; if (!p) return;
    g.save(); g.beginPath(); g.roundRect((c.x - 0.0171) * W, (c.y - c.h / 2) * H, (x - c.x + 0.0171 + (p === 1 ? 0.0244 : 0)) * W, c.h * H, 0.4 * c.h * H); g.clip(); whole(g, i); g.restore();
  },
};
const paintScreen = (g: G, t: number, s: Screen, img: Record<string, Img>) => {
  const i = img[s.image]; if (s.scroll) { const h = Math.min(i.height, (i.width * H) / W); g.drawImage(i, 0, span(t, s.scroll.at, s.scroll.len) * Math.min(s.scroll.to * i.height, i.height - h), i.width, h, 0, 0, W, (h * W) / i.width); } else whole(g, i);
  for (const c of s.changes) change[c.how](g, t, c, img[c.image]);
};

/** Second at which a stroke that starts at `at` has run `share` of its way. */
const reached = (at: number, len: number, share: number) => { let p = 0; while (p < 1 && E.ink(p) < share) p += 0.002; return at + p * len; };

export const loadRoom = (R: Room) => async (): Promise<Scene3D> => {
  const pics = R.pictures, names = [...new Set([...R.screens.flatMap((s) => [s.image, ...s.changes.map((c) => c.image)]), ...(R.stage?.bricks ?? []).flatMap((b) => ('image' in b && b.image ? [b.image] : 'items' in b ? b.items.flatMap((x) => ('image' in x && x.image ? [x.image] : [])) : []))])];
  const [imgs, before, after, art] = await Promise.all([Promise.all(names.map(load)), Promise.all((pics?.before ?? []).map(load)), Promise.all((pics?.after ?? []).map(load)), R.logo.kind === 'image' ? load(R.logo.file as string) : null, document.fonts.load(font(200))]);
  const img = Object.fromEntries(names.map((n, i) => [n, imgs[i]])), ground = floor(R.logo, R.screens.length, before.length), plan = R.stage ? { ...ground, screens: R.stage.screens, pictures: R.stage.pictures } : ground, scene = stage(), edge = paperMaterial(), drawn = R.logo.kind === 'strokes';

  // Words: ink on nothing, cut off below the line they rise from. Same motion as the film's other type.
  const FS = 220;
  const wordline = (line: Word[], parent: THREE.Object3D, x0: number, base0: number, z: number, size: number) => {
    const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), -base0), k = size / FS, base = base0 + size * 0.27; let x = x0;
    return line.map((w) => {
      const c = document.createElement('canvas'), g = c.getContext('2d') as G, face = font(FS), pad = 24, space = `${(-0.035 + TYPE.track) * FS}px`;
      g.font = face; g.letterSpacing = space; const adv = g.measureText(w.w).width; c.width = Math.ceil(adv + pad * 2); c.height = Math.round(FS * 1.3);
      g.font = face; g.letterSpacing = space; g.fillStyle = w.color ?? INK; g.fillText(w.w, pad, FS * 0.98);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(c.width * k, c.height * k), new THREE.MeshBasicMaterial({ map: texture(c), transparent: true, depthWrite: false, clippingPlanes: [clip] }));
      const X = x + (c.width / 2 - pad) * k, Y = base + (FS * 0.98 - c.height / 2) * k; x += (adv + 0.2 * FS) * k; m.position.set(X, Y, z); parent.add(m);
      return (t: number, out: number, i: number) => { const p = span(t, w.at - 0.17, 0.62, 'arrive'), q = span(t, out + i * 0.025, 0.34, 'leave'); m.visible = p > 0 && q < 1; m.position.y = Y - (1 - p + q) * size * 1.32; };
    });
  };
  const arrow = () => {
    const s = new THREE.Shape(); [[0, 0], [0, -1], [0.225, -0.79], [0.375, -1.13], [0.53, -1.062], [0.385, -0.73], [0.69, -0.73]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
    const o = new THREE.Group(), mk = (color: string, bevel: number, z: number) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: bevel, bevelSegments: 3 }), new THREE.MeshLambertMaterial({ color })); m.position.z = z; m.castShadow = true; o.add(m); };
    mk('#ffffff', 0.075, 0); mk(PRINT, 0.004, 0.05); o.scale.setScalar(0.2); return o;
  };

  const at = shares(R.screens.length), screens = plan.screens.map((p, i) => {
    const d = R.screens[i], c = document.createElement('canvas'); c.width = W; c.height = H; const tex = texture(c), g = c.getContext('2d') as G;
    const o = new THREE.Group(); o.position.set(p.x, 0, p.z); o.rotation.y = p.yaw; scene.add(o);
    const panel = slab(SCREEN.w, SCREEN.h, SCREEN.d, new THREE.MeshLambertMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.14 }), edge, 0.014); (panel.material as THREE.Material[])[5] = edge; o.add(panel);
    const words = wordline(d.line, o, -SCREEN.w / 2, SCREEN.h + 0.045, 0, d.size), hand = d.pointer.length ? arrow() : null; if (hand) o.add(hand);
    return { d, tex, g, panel, words, hand, last: -1, down: R.stage ? d.out + 0.1 : drawn ? reached(R.ink.at[0], R.ink.len, at[i]) - 0.42 : R.ink.at[0] - 0.35 + i * 0.09 };
  });
  const n = before.length, face = (c: Img) => new THREE.MeshLambertMaterial({ map: texture(c) });
  const cards = plan.pictures.map((p, i) => { const m = slab(ART, ART, 0.045, edge, edge, 0.012), f = m.material as THREE.Material[]; f[4] = face(before[i]); f[5] = face(after[i]); m.position.set(p.x, 0, p.z); scene.add(m); return { m, p, gone: R.stage ? (R.stage.again?.back ?? 1e9) : drawn && R.ink.at.length > 1 ? reached(R.ink.at[1], R.ink.len * 0.86, 0.5 + ((i - (n - 1) / 2) * 1.5) / 16) - 0.4 : R.ink.at[0] - 0.3 + i * 0.05 }; });
  let artWords: ReturnType<typeof wordline> = [];
  if (pics && n) { const a = plan.pictures[Math.ceil(n / 2) - 1], b = plan.pictures[Math.min(n - 1, Math.ceil(n / 2))], sign = new THREE.Group(); sign.position.set((a.x + b.x) / 2, 0, (a.z + b.z) / 2); sign.rotation.y = (a.yaw + b.yaw) / 2; scene.add(sign); artWords = wordline(pics.line, sign, -2.08, ART + 0.07, -0.05, pics.size); }

  const clay = new THREE.MeshLambertMaterial({ color: new THREE.Color(ACCENT).multiplyScalar(1.104) }), keep = slab(KEEP.w, KEEP.h, KEEP.d, clay, clay, 0.012); // lifted: its lit face is exactly the accent
  keep.position.set(plan.slab.x, KEEP.h / 2, plan.slab.z); keep.rotation.y = 0.35; scene.add(keep);
  const body = R.stage ? way(R.stage.block) : null, bricks = R.stage && body ? loadStage(scene, R.stage, img, edge, body, keep) : null, again = R.stage?.again; // the block goes from scene to scene

  // ---- the mark, on the floor ----
  const flat = (color: string) => new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }), hue = (c: string) => (c === 'ink' ? INK : c === 'grey' ? '#787772' : c === 'accent' ? ACCENT : c);
  // a stroke runs along its curve with a round head, like a pen
  const stroke = (d: string, color: string, width: number, y: number) => {
    const N = 240, R0 = (width / 2) * S, pts = trail(d, N), v = new Float32Array((N + 1) * 6), idx: number[] = [], m = flat(color);
    pts.forEach((p, i) => { v.set([p.x + p.n.x * R0, y, p.z + p.n.z * R0, p.x - p.n.x * R0, y, p.z - p.n.z * R0], i * 6); if (i) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1); });
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(v, 3)); geo.setIndex(idx); const line = new THREE.Mesh(geo, m); line.frustumCulled = false; scene.add(line);
    const disc = () => { const c = new THREE.Mesh(new THREE.CircleGeometry(R0, 96).rotateX(-Math.PI / 2), m); c.position.y = y; scene.add(c); return c; }, tail = disc(), head = disc(); tail.position.set(pts[0].x, y, pts[0].z);
    return (p: number) => { line.visible = tail.visible = head.visible = p > 0; const f = p * N, i = Math.min(N - 1, Math.floor(f)), u = f - i; geo.setDrawRange(0, 6 * i); head.position.set(pts[i].x + (pts[i + 1].x - pts[i].x) * u, y, pts[i].z + (pts[i + 1].z - pts[i].z) * u); };
  };
  const pens = drawn ? R.logo.strokes.map((s, i) => stroke(s.d, hue(s.color), s.width, 0.006 - i * 0.001)) : [];
  let dot: THREE.Mesh | null = null, spread: ((p: number) => void) | null = null;
  if (drawn && R.logo.dot) { const c = toWorld(R.logo.dot[0], R.logo.dot[1]); dot = new THREE.Mesh(new THREE.CircleGeometry(R.logo.dot[2] * S, 128).rotateX(-Math.PI / 2), flat(ACCENT)); dot.position.set(c.x, 0.007, c.z); }
  if (R.logo.kind === 'block') { const h = R.mark.size, w = h * R.logo.aspect, r = w * 0.09, s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); dot = new THREE.Mesh(new THREE.ShapeGeometry(s, 24).rotateX(-Math.PI / 2), flat(ACCENT)); dot.position.set(R.mark.x, 0.007, R.mark.z); }
  if (dot) scene.add(dot);
  if (art) { // any other logo: ink spreads out from where the slab stood until the whole mark is there
    const h = R.mark.size, w = h * R.logo.aspect, k = 2048 / Math.max(w, h), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); const g = c.getContext('2d') as G, tex = texture(c); let was = -1;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); m.position.set(R.mark.x, 0.006, R.mark.z); scene.add(m);
    const cx = Math.min(c.width, Math.max(0, (plan.slab.x - R.mark.x + w / 2) * k)), cy = Math.min(c.height, Math.max(0, (plan.slab.z - R.mark.z + h / 2) * k)), far = Math.hypot(Math.max(cx, c.width - cx), Math.max(cy, c.height - cy)) * 1.12;
    spread = (p) => { m.visible = p > 0; if (p === was || !p) return; was = p; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, c.width, c.height); g.drawImage(art, 0, 0, c.width, c.height); if (p < 1) { const r = far * p, f = g.createRadialGradient(cx, cy, r * 0.9, cx, cy, r); f.addColorStop(0, '#000'); f.addColorStop(1, 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = f; g.fillRect(0, 0, c.width, c.height); } tex.needsUpdate = true; };
  }

  return { scene, pose: (t) => {
    const frame = Math.round(t * FPS);
    for (const s of screens) {
      const y = span(t, s.d.up, 0.85, 'arrive') - span(t, s.down, 0.42, 'smooth') + (again ? span(t, again.at, 1, 'arrive') - span(t, again.back, 0.6, 'smooth') : 0); s.panel.position.y = SCREEN.h / 2 - (1 - y) * (SCREEN.h + 0.03); s.panel.visible = y > 0;
      s.words.forEach((w, i) => w(t, s.d.out, i));
      if (s.panel.visible && s.last !== frame) { s.last = frame; paintScreen(s.g, frame / FPS, s.d, img); s.tex.needsUpdate = true; }
      if (s.hand) {
        const k = s.d.pointer; let i = 0; while (i < k.length - 2 && t > k[i + 1].t) i++; const a = k[i], z = k[i + 1], p = span(t, a.t, z.t - a.t, 'hand'), X = a.x + (z.x - a.x) * p, Y = a.y + (z.y - a.y) * p;
        let lift = 0.07; k.forEach((q, j) => { if (q.down) lift -= 0.055 * span(t, q.t - 0.08, 0.08) * (1 - span(t, k[j + 1]?.held ? k[j + 1].t : q.t + 0.06, 0.12)); });
        s.hand.visible = t > k[0].t && t < k[k.length - 1].t && s.panel.visible; s.hand.position.set((X - 0.5) * SCREEN.w, s.panel.position.y + (0.5 - Y) * SCREEN.h, SCREEN.d / 2 + lift);
      }
    }
    if (pics) {
      cards.forEach((a, i) => { const y = span(t, pics.up + i * 0.055, 0.7, 'arrive') - span(t, pics.down + i * 0.03, 0.42) + span(t, pics.again + i * 0.05, 0.7, 'arrive') - span(t, a.gone, 0.4); a.m.position.y = ART / 2 - (1 - y) * (ART + 0.03); a.m.visible = y > 0; a.m.rotation.y = a.p.yaw - Math.PI * span(t, pics.turn + i * 0.1282, 0.62, 'swoop'); });
      artWords.forEach((w, i) => w(t, pics.out, i));
    }
    const s = span(t, R.sink, 0.5); if (body) { const b = body(t); keep.position.set(b.x, 0, b.z); keep.rotation.y = b.yaw; keep.scale.set(b.w / KEEP.w, b.h / KEEP.h, b.d / KEEP.d); keep.position.y = b.y + b.h / 2 - s * (b.h + 0.03); } else keep.position.y = KEEP.h / 2 - s * (KEEP.h + 0.03); keep.visible = s < 1; bricks?.(t);
    pens.forEach((pen, i) => pen(span(t, R.ink.at[i], R.ink.len * (i ? 0.86 : 1), 'ink'))); spread?.(span(frame / FPS, R.ink.at[0], R.ink.len, 'ink')); // painted once for each frame
    if (dot) { const o = span(t, R.ink.dot, 0.7, 'arrive'); dot.visible = o > 0; dot.scale.setScalar(Math.max(0.001, o)); }
  } };
};
