// The scenes that can stand on the stage in any order. Each one is built once and then posed for an instant t. The block of
// the brand's colour is not drawn here: it goes from scene to scene and plays a part in each of them.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { E, span } from '../ease';
import { sheet } from '../hook';
import { KEEP } from '../floor';
import { ACCENT, INK, PRINT, TYPE, type Body, type Brick, type Page, type Room } from '../plan';
import { texture } from '../render3d';
import { lum, mix, readable } from '../colour';
import { backs, board, DARK, drawn, label, letters, many, ON_WHITE, painted, sign, stay, wide, white, wrap, write, type G, type Kit } from './kit';
import { relief } from './outline';
import { crowd, me, MAZE, maze, PINS, PRINTS, rnd, SHEET, sheets, splitAt } from './layout';

type Of<D> = Extract<Brick, { do: D }>;
const box = (w: number, h: number, d: number, r = 0.012) => new RoundedBoxGeometry(w, h, d, 3, r), lambert = (color: string) => new THREE.MeshLambertMaterial({ color });
const solid = (k: Kit, geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[]) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; k.o.add(m); return m; };
const mixed = (a: number, b: number, p: number) => a + (b - a) * p;
/** A name plate that leans back in front of a thing, like a price in a shop window. */
const plate = (k: Kit, s: string, w: number, x: number, z: number, y = 0) => {
  const h = 0.32, size = Math.min(210, (w * 900) / (wide(document.createElement('canvas').getContext('2d') as G, s, 210, TYPE.weight) / 210)), m = board(w, h, 0.03, painted(w, h, (g) => { g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, w * 1000, h * 1000); write(g, s, (w * 1000 - wide(g, s, size, TYPE.weight)) / 2, h * 500 + size * 0.34, size, TYPE.weight, PRINT); }, 0.7), k); m.rotation.x = -0.55; m.position.set(x, 0, z);
  return (p: number) => { m.visible = p > 0; m.position.y = y + 0.15 - (1 - p) * 0.42; };
};

const MAKE: { [D in Brick['do']]: (b: Of<D>, k: Kit) => (t: number) => void } = {
  // ---- letters of thick paper stand up, word by word, while the block runs along like a cursor
  words: (b, k) => {
    const front = lambert(INK), hot = lambert(ACCENT), side = lambert(DARK ? '#8d8b84' : '#d6d4cb'), step = () => (DARK ? lambert('#29292c') : white()), all = b.words.map((w) => { const m = letters(w.d, w.accent ? hot : front, side); m.position.set(w.x, -9, w.z); k.o.add(m); return m; }), tiers = b.tiers.map((q) => solid(k, box(q.w, q.y, 0.62), step()));
    return (t) => { tiers.forEach((m, i) => { const q = b.tiers[i], p = stay(t, b.up + 0.1 * i, b.out + 0.12); m.visible = p > 0; m.position.set(0, q.y / 2 - (1 - p) * (q.y + 0.03), q.z); }); all.forEach((m, i) => { const w = b.words[i], p = span(t, w.at - 0.17, 0.72, 'arrive') - span(t, b.out + i * 0.03, 0.36, 'leave'); m.visible = p > 0; m.position.y = w.y - (1 - p) * 1.32; }); };
  },
  // ---- a number on flip cards, like the board of an old railway station
  number: (b, k) => {
    const W = 0.84, H = 0.62, ink = DARK ? PRINT : '#f8f7f3', ground = DARK ? '#fdfcfa' : '#1c1c1a', face = (g: G, c: string, x: number, w: number, color: string) => { const z = Math.min(1180, (w * 860) / (wide(g, c, 1000, TYPE.weight) / 1000)); write(g, c, x + (w * 1000 - wide(g, c, z, TYPE.weight)) / 2, 630 + (z * TYPE.cap) / 2, z, TYPE.weight, color); };
    const atlas = painted(W * 10, H * 2 + 0.02, (g) => { g.fillStyle = ground; g.fillRect(0, 0, 8400, 1260); for (let d = 0; d < 10; d++) face(g, `${d}`, d * 840, W, ink); }, 0.45), half = () => { const x = atlas.clone(); x.needsUpdate = true; return x; }, rim = lambert(DARK ? '#d9d7cf' : '#2a2a27'), PIN = 0.055;
    const at = (x: THREE.Texture, d: number, top: boolean, back = false) => { x.repeat.set(back ? -0.1 : 0.1, back ? -0.5 : 0.5); x.offset.set(d / 10 + (back ? 0.1 : 0), back ? (top ? 1 : 0.5) : top ? 0.5 : 0); };
    const cards = b.cards.map((c) => {
      const o = new THREE.Group(); o.position.x = c.x; k.o.add(o); const post = new THREE.Mesh(box(c.w, 1.4, 0.1), k.edge); post.castShadow = post.receiveShadow = true; o.add(post);
      if (!/\d/.test(c.c)) { const w = c.w - 0.08, m = new THREE.Mesh(box(w, 1.27, 0.03, 0.01), [rim, rim, rim, rim, new THREE.MeshLambertMaterial({ map: painted(w, 1.26, (g) => { g.fillStyle = ground; g.fillRect(0, 0, w * 1000, 1260); face(g, c.c, 0, w, ACCENT); }, 0.45) }), rim]); m.position.z = PIN + 0.012; m.castShadow = m.receiveShadow = true; o.add(m); return { o, c, pose: () => {} }; }
      const tops = [half(), half(), half(), half()], plate = (front: THREE.Texture, back?: THREE.Texture) => { const m = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.014).translate(0, H / 2 + 0.006, 0), [rim, rim, rim, rim, new THREE.MeshLambertMaterial({ map: front }), back ? new THREE.MeshLambertMaterial({ map: back }) : rim]); m.castShadow = m.receiveShadow = true; o.add(m); return m; };
      const up = plate(tops[0]), low = plate(tops[1]), flap = plate(tops[2], tops[3]); up.position.z = PIN; low.position.set(0, -H - 0.012, PIN); flap.position.z = PIN + 0.012;
      return { o, c, pose: (t: number) => {
        const u = Math.min(1, Math.max(0, (t - c.at) / c.len)), p = c.n * (1 - (1 - u) ** 2.2), j = Math.min(c.n, Math.floor(p + 1e-6)), f = j === c.n ? 0 : p - j, d = (((+c.c - c.n + j) % 10) + 10) % 10, e = (d + 1) % 10;
        at(tops[0], f ? e : d, true); at(tops[1], d, false); flap.visible = f > 0; if (f) { at(tops[2], d, true); at(tops[3], e, false, true); flap.rotation.x = Math.PI * f ** 1.45; }
      } };
    });
    return (t) => cards.forEach(({ o, c, pose }, i) => { const p = stay(t, b.up + i * 0.06, b.out + i * 0.03); o.visible = p > 0; o.position.y = 0.7 - (1 - p) * 1.45; if (o.visible) pose(t); void c; });
  },
  // ---- the block walks along a line and at every station a sign comes up
  timeline: (b, k) => {
    const all = b.items.map((q) => { const m = board(b.w, b.h, 0.05, label(q, b.w, b.h, q.image ? k.img[q.image] : undefined, 0.5), k); m.position.set(q.x, -9, -0.72); m.rotation.y = -0.1; const tick = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.42).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: INK })); tick.position.set(q.x, 0.0045, 0.36); k.o.add(tick); return { q, m, tick }; }); let far = -1.9; const line = drawn(k, b.line, INK, 0.05, 0.004, (t) => ({ x: (far = Math.max(far, k.body(t).x)), z: 0.36 })); // straight, also when the block still comes from the scene before
    return (t) => { const o = span(t, b.out + 0.1, 0.4); line(o < 1 ? t : -1e9); const x = k.body(t).x; all.forEach(({ q, m, tick }, i) => { const p = stay(t, q.at, b.out + 0.02 * i, 0.85); m.visible = p > 0; m.position.y = b.h / 2 - (1 - p) * (b.h + 0.04); const s = Math.min(1, Math.max(0, (x - q.x + 0.25) / 0.3)) * (1 - o); tick.visible = s > 0; tick.scale.z = Math.max(0.001, s); }); };
  },
  // ---- bars of paper, and the block grows to be the one that matters
  bars: (b, k) => {
    const all = b.items.map((q) => ({ q, m: q.accent ? null : solid(k, box(b.w, 1, 0.42), white()), top: sign(q.text, 0.36, q.accent ? (DARK ? ACCENT : ON_WHITE) : INK, TYPE.strong), name: plate(k, q.name, b.w + 0.26, q.x, 0.62) })); all.forEach((x) => k.o.add(x.top));
    return (t) => all.forEach(({ q, m, top, name }, i) => { const p = span(t, q.at, 0.95, 'arrive') - span(t, b.out + i * 0.03, 0.42), h = m ? q.h * p : k.body(t).h; if (m) { m.visible = p > 0; m.scale.y = Math.max(0.001, h); m.position.set(q.x, h / 2, 0); } const o = span(t, b.out - 0.15, 0.4); top.visible = p > 0.02 && o < 1; top.position.set(q.x, Math.max(m ? h : Math.min(h, q.h), 0.24 * p) * (1 - o) + 0.1 - 0.7 * o, 0.1); name(stay(t, b.up + 0.15 + i * 0.07, b.out + i * 0.03, 0.7)); });
  },
  // ---- cards are dealt from a stack
  cards: (b, k) => {
    const rear = backs(b.items.map((q) => q.back), b.w, b.h, 0.5), all = b.items.map((q, i) => ({ q, m: board(b.w, b.h, 0.05, label(q, b.w, b.h, q.image ? k.img[q.image] : undefined, 0.5, i), k, rear[i]) }));
    return (t) => all.forEach(({ q, m }, i) => { const y = stay(t, b.up + i * 0.03, b.out + i * 0.04), p = span(t, q.at, 0.85, 'swoop'); m.visible = y > 0; m.position.set(q.x * p, b.h / 2 - (1 - y) * (b.h + 0.04), mixed(-0.07 * i, q.z, p) + 0.5 * 4 * p * (1 - p)); m.rotation.y = q.yaw * p + (b.flip === null ? 0 : Math.PI * span(t, b.flip + i * 0.11, 0.7, 'swoop')); });
  },
  // ---- a question is typed, and the answer comes word by word
  chat: (b, k) => {
    const W = 3.4, H = b.h, c = document.createElement('canvas'), S = 0.6; c.width = W * 1000 * S; c.height = H * 1000 * S; const g = c.getContext('2d') as G, tex = texture(c), sheetOf = board(W, H, 0.05, tex, k), m = 190; let last = -1;
    const ask = Math.min(170, (170 * (W * 1000 - 2 * m - 340)) / Math.max(1, wide(g, b.ask, 170, TYPE.weight))), bubble = (y: number, typed: string, p: number) => { const w = wide(g, typed, ask, TYPE.weight), bw = mixed(W * 1000 - 2 * m, wide(g, b.ask, ask, TYPE.weight) + 200, p), x = W * 1000 - m - bw; g.fillStyle = `rgba(239,237,230,${p})`; g.strokeStyle = `rgba(196,194,186,${1 - p})`; g.lineWidth = 7; g.beginPath(); g.roundRect(x, y, bw, 280, 90); g.fill(); g.stroke(); write(g, typed, x + 100, y + 140 + ask * 0.35, ask, TYPE.weight, PRINT); return x + 100 + w; };
    const icon = b.image ? k.img[b.image] : null, in_ = icon ? 330 : 0, side = 235;
    const paint = (t: number) => {
      g.setTransform(S, 0, 0, S, 0, 0); g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, W * 1000, H * 1000); const n = b.keys.filter((x) => x <= t).length, p = span(t, b.enter, 0.6, 'swoop'), y = mixed(H * 1000 - m - 280, m, p), x = bubble(y, b.ask.slice(0, n), p);
      if (p === 0) { g.fillStyle = ACCENT; g.fillRect(x + 22, y + 140 - ask * 0.52, ask * 0.42, ask * 1.04); }
      if (icon) { const a = E.arrive(Math.min(1, Math.max(0, (t - b.enter - 0.35) / 0.62))), z = side / Math.max(icon.width, icon.height), y0 = 330 + m + b.size * 0.75 - side / 2; if (a > 0) { g.save(); g.beginPath(); g.rect(m - 20, y0 - 12, side + 40, side + 24); g.clip(); g.drawImage(icon, m + (side - icon.width * z) / 2, y0 + (side - icon.height * z) / 2 + (1 - a) * (side + 30), icon.width * z, icon.height * z); g.restore(); } }
      b.answer.forEach((l, i) => { const base = 330 + m + b.size * (1.1 + i * 1.18); let q = m + in_; for (const w of l) { const a = E.arrive(Math.min(1, Math.max(0, (t - w.at + 0.17) / 0.62))), wd = wide(g, w.w, b.size, TYPE.strong); if (a > 0) { g.save(); g.beginPath(); g.rect(q - 20, base - b.size * 0.98, wd + 40, b.size * 1.24); g.clip(); write(g, w.w, q, base + (1 - a) * b.size * 1.28, b.size, TYPE.strong, w.color ?? PRINT); g.restore(); } q += wd + b.size * 0.24; } }); tex.needsUpdate = true;
    };
    return (t) => { const p = stay(t, b.up, b.out); sheetOf.visible = p > 0; sheetOf.position.y = H / 2 - (1 - p) * (H + 0.04); const f = Math.round(t * 60); if (sheetOf.visible && f !== last) { last = f; paint(f / 60); } };
  },
  // ---- the real symbol, cut out of thick board: the block stands before it like a curtain and goes aside
  symbol: (b, k) => {
    const m = relief(k.img[b.image], b.w, b.h, b.deep); k.o.add(m);
    return (t) => { const p = span(t, b.at - 0.3, 0.05, 'even') - span(t, b.out, 0.5, 'smooth'); m.visible = p > 0; m.position.y = -(1 - p) * (b.h + 0.05); };
  },
  // ---- a real page of the web stands there as a sheet, and a marker runs over the words that count
  page: (b, k) => {
    const i = k.img[b.image], c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }) as G; g.drawImage(i, 0, 0); const W = c.width, H = c.height, tex = texture(c), m = board(b.w, b.h, 0.04, null, k); (m.material as THREE.Material[])[4] = new THREE.MeshLambertMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.12 });
    const inks = b.marks.map((q) => { const d = g.getImageData(Math.round(q.x * W), Math.round(q.y * H), Math.max(1, Math.round(q.w * W)), Math.max(1, Math.round(q.h * H))).data; let s = 0; for (let j = 0; j < d.length; j += 16) s += 0.2126 * d[j] + 0.7152 * d[j + 1] + 0.0722 * d[j + 2]; const light = s / (d.length / 16) > 128; return { light, color: light ? readable(mix(ACCENT, '#ffffff', 0.3), '#141413', 9) : lum(ACCENT) > 0.18 ? mix(ACCENT, '#000000', 0.5) : ACCENT }; }), name = plate(k, b.host, Math.min(1.9, 0.3 + b.host.length * 0.1), -b.w / 2 + 1.05, 0.42); let was = -1;
    const paint = (t: number) => { g.globalCompositeOperation = 'source-over'; g.drawImage(i, 0, 0); b.marks.forEach((q, j) => { const p = span(t, q.at, q.len, 'glide'); if (!p) return; const x = (q.x - 0.004) * W, y = (q.y + q.h * 0.04) * H, h = q.h * H * 0.92; g.globalCompositeOperation = inks[j].light ? 'multiply' : 'screen'; g.fillStyle = inks[j].color; g.beginPath(); g.roundRect(x, y, Math.max(1, (q.w + 0.008) * W * p), h, h * 0.1); g.fill(); }); tex.needsUpdate = true; };
    return (t) => { const f = Math.round(t * 60) / 60, p = stay(t, b.up, b.out, 0.9), s = b.marks.reduce((a, q) => a + span(f, q.at, q.len, 'glide'), 0); m.visible = p > 0; m.position.y = b.h / 2 - (1 - p) * (b.h + 0.04); if (m.visible && s !== was) { was = s; paint(f); } /* once for each frame, not for each of its 64 passes: the page is large, and sending it to the graphics chip is slow */ name(stay(t, b.up + 0.4, b.out, 0.7)); };
  },
  // ---- real pictures as prints with a white margin, what they show stands below them
  photos: (b, k) => {
    const all = b.items.map((q) => { const i = k.img[q.image], M = PRINTS.margin * 1000, W = q.w * 1000, H = q.h * 1000, pw = W - 2 * M, ph = H - M - (q.name ? PRINTS.foot * 1000 : M), s = Math.min(2.2, Math.max(0.5, i.width / pw)), x = painted(q.w, q.h, (g) => {
      g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, W, H); g.imageSmoothingQuality = 'high'; g.drawImage(i, M, M, pw, ph); g.strokeStyle = 'rgba(20,20,19,0.16)'; g.lineWidth = 3; g.strokeRect(M, M, pw, ph); if (q.name) { const z = Math.min(158, (pw * 158) / wide(g, q.name, 158, TYPE.weight)); write(g, q.name, M, H - PRINTS.foot * 500 + z * TYPE.cap * 0.5, z, TYPE.weight, PRINT); }
    }, s), m = board(q.w, q.h, 0.05, null, k); (m.material as THREE.Material[])[4] = new THREE.MeshLambertMaterial({ map: x, emissive: '#ffffff', emissiveMap: x, emissiveIntensity: 0.1 }); m.position.set(q.x, -9, q.z); m.rotation.y = q.yaw; return { q, m }; });
    return (t) => all.forEach(({ q, m }, i) => { const p = stay(t, q.at, b.out + i * 0.05, 0.9); m.visible = p > 0; m.position.y = q.h / 2 - (1 - p) * (q.h + 0.04); });
  },
  // ---- a wall of tall slats with the light behind it; they turn, from the middle outwards, and the light comes in
  gate: (b, k) => {
    const w = 0.5, H = 2.35, f = many(k.o, box(w + 0.012, H + 0.06, 0.055, 0.008), white(), b.n), mid = (b.n - 1) / 2;
    return (t) => { for (let i = 0; i < b.n; i++) { const d = Math.abs(i - mid), p = stay(t, b.up + d * 0.018, b.out + d * 0.012), a = span(t, b.open + d * 0.075, 1.25, 'swoop') * 1.5; f.put(i, (i - mid) * w, H / 2 - (1 - p) * (H + 0.04), 0, i < mid ? -a : a); } f.m.visible = t > b.up; f.done(); };
  },
  // ---- papers lie about in a mess, then every one flies to its place
  order: (b, k) => {
    const kinds = (['article', 'table', 'mail', 'code', 'article'] as Page['kind'][]).map((kind, i) => { const ids = sheets.map((_, j) => j).filter((j) => sheets[j].kind === i), top = new THREE.MeshLambertMaterial({ map: sheet({ kind, brand: '', title: [''] }, i + 3).tex }); return { ids, f: many(k.o, new THREE.BoxGeometry(SHEET.w, 0.006, SHEET.h), [k.edge, k.edge, top, k.edge, k.edge, k.edge], ids.length) }; });
    return (t) => { for (const { ids, f } of kinds) { f.m.visible = t > b.up; ids.forEach((i, j) => { const s = sheets[i], q = span(t, b.up + rnd(i, 8) * 0.7, 1.1, 'arrive'), p = span(t, b.at + s.late, 1, 'swoop'), z = 1 - span(t, b.out + rnd(i, 9) * 0.2, 0.3, 'leave'), far = 1 + 1.9 * (1 - q); f.put(j, mixed(s.x0 * far, s.x, p), mixed(s.y, 0.006, p) + 1.5 * p * (1 - p), mixed(s.z0 * far, s.z, p), s.turn * (1 - p) + (1 - q) * 1.4, s.tilt * (1 - p) * 0 + Math.sin(p * Math.PI) * 0.35, 0, z || 0.0001, 1, z || 0.0001); }); f.done(); } };
  },
  // ---- all turn together, on the beat; one does not. Then all look at it
  crowd: (b, k) => {
    const f = many(k.o, box(0.34, 0.7, 0.07, 0.01), white(), crowd.length - 1), all = crowd.filter((c) => c !== me);
    return (t) => { f.m.visible = t > b.up; all.forEach((c, i) => { const wave = (c.c + c.r) * 0.012, p = stay(t, b.up + wave * 1.6, b.out + wave * 0.6), q = span(t, b.at + Math.hypot(c.x - me.x, c.z - me.z) * 0.07, 0.8, 'swoop'); let a = b.turns.reduce((s, x) => s + (Math.PI / 2) * span(t, x + wave, 0.42, 'swoop'), 0); const to = Math.atan2(me.x - c.x, me.z - c.z), d = Math.atan2(Math.sin(to - a), Math.cos(to - a)); a += d * q; f.put(i, c.x, 0.35 - (1 - p) * 0.74, c.z, a); }); f.done(); };
  },
  // ---- the long way through a maze; then its walls go and the way is straight
  maze: (b, k) => {
    const W = maze.walls, f = many(k.o, box(MAZE.cell + 0.055, MAZE.h, 0.055, 0.008), white(), W.length), long = drawn(k, [b.line[0], b.fall], DARK ? '#6d6b64' : '#b3b1a8', 0.05, 0.004), straight = drawn(k, [b.fall, b.line[1]], ACCENT, 0.085, 0.006), here = k.body(b.fall);
    return (t) => { const o = t > b.out + 0.25; f.m.visible = t > b.up; W.forEach((w, i) => { const p = span(t, b.up + (w.x + 6) * 0.035, 0.7, 'arrive') - span(t, b.fall + Math.hypot(w.x - here.x, w.z - here.z) * 0.055, 0.5, 'smooth'); f.put(i, w.x, MAZE.h / 2 - (1 - p) * (MAZE.h + 0.03), w.z, w.along ? 0 : Math.PI / 2); }); f.done(); long(o ? -1e9 : t); straight(o ? -1e9 : t); };
  },
  // ---- one becomes two, two become four
  grow: (b, k) => {
    const n = b.splits.length, N = 2 ** n, f = many(k.o, box(0.34, 0.68, 0.07, 0.01), white(), N - 1), at = b.splits.map((_, j) => splitAt(j));
    return (t) => { const p = b.splits.map((s, j) => span(t, s, Math.max(0.34, 0.62 - j * 0.035), 'swoop')); f.m.visible = t > b.splits[0]; for (let i = 1; i < N; i++) { let x = 0, z = 0, top = 0; for (let j = 0; j < n; j++) if (i & (1 << j)) { x += at[j].x * p[j]; z += at[j].z * p[j]; top = j; } const o = span(t, b.out + Math.hypot(x, z) * 0.02, 0.4), y = 0.34 - o * 0.72; f.put(i - 1, x, t < b.splits[top] ? -5 : y, z); } f.done(); };
  },
  // ---- a field of pins moves like water, then a word rises out of it
  wave: (b, k) => {
    const { cols, rows, gap } = PINS, c = document.createElement('canvas'), q = 6; c.width = cols * q; c.height = rows * q; const g = c.getContext('2d', { willReadFrequently: true }) as G, fat = Math.max(700, TYPE.strong), z = Math.min(rows * q * 0.98, (cols * q * 0.94) / (wide(g, b.word, 100, fat) / 100)); write(g, b.word, (cols * q - wide(g, b.word, z, fat)) / 2, (rows * q) / 2 + z * TYPE.cap * 0.5, z, fat, '#000');
    const px = g.getImageData(0, 0, c.width, c.height).data, on = (i: number, j: number) => { let s = 0; for (let y = 0; y < q; y++) for (let x = 0; x < q; x++) s += px[((j * q + y) * c.width + i * q + x) * 4 + 3]; return s / (q * q * 255); }, all = Array.from({ length: cols * rows }, (_, n) => { const i = n % cols, j = Math.floor(n / cols), a = on(i, j); return { x: (i - (cols - 1) / 2) * gap, z: (j - (rows - 1) / 2) * gap, a }; }), hot = lambert('#ffffff'), pin = () => new THREE.BoxGeometry(gap * 0.88, 1, gap * 0.88).translate(0, -0.5, 0), field = all.filter((x) => x.a < 0.42), word = all.filter((x) => x.a >= 0.42), F = many(k.o, pin(), white(), field.length), O = many(k.o, pin(), hot, word.length), pale = new THREE.Color('#fbfaf7'), strong = new THREE.Color(DARK ? ACCENT : ACCENT);
    const sea = (x: number, y: number, t: number) => 0.21 + 0.1 * Math.sin(x * 1.15 - t * 2.3 + 0.7 * Math.sin(y * 1.3 + t * 0.9)) + 0.055 * Math.sin(x * 0.55 + y * 1.9 + t * 1.7) + 0.03 * Math.sin(x * 2.9 - y * 1.1 - t * 3.1);
    return (t) => { const c1 = span(t, b.at + 0.35, 0.9); hot.color.copy(pale).lerp(strong, c1); for (const [set, f, h] of [[field, F, 0.05], [word, O, 0.44]] as const) { f.m.visible = t > b.up; set.forEach((s, i) => { const y = stay(t, b.up + Math.hypot(s.x, s.z) * 0.05, b.out + Math.abs(s.x) * 0.02, 0.8, 0.4), p = span(t, b.at + (s.x + 6) * 0.045, 0.9, 'swoop'); f.put(i, s.x, mixed(sea(s.x, s.z, t), h, p) * y + (y - 1) * 0.02, s.z); }); f.done(); } };
  },
  // ---- two sides and a gap; planks close it and the block goes over
  bridge: (b, k) => {
    const W = 3.5, H = 0.86, side = (s: string, x: number) => { const m = solid(k, box(W, H, 1.9), [k.edge, k.edge, k.edge, k.edge, new THREE.MeshLambertMaterial({ map: painted(W, H, (g) => { g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, W * 1000, H * 1000); const z = Math.min(430, (W * 780) / (wide(g, s, 100, TYPE.strong) / 100)); write(g, s, (W * 1000 - wide(g, s, z, TYPE.strong)) / 2, H * 500 + z * TYPE.cap * 0.5, z, TYPE.strong, PRINT); }, 0.5) }), k.edge]); m.position.x = x; return m; }, two = [side(b.names[0], -3.6), side(b.names[1], 3.6)], n = b.planks.length, gap = 3.7 / n, f = many(k.o, box(gap - 0.03, 0.09, 1.35, 0.01), white(), n);
    return (t) => { two.forEach((m, i) => { const p = stay(t, b.up + i * 0.12, b.out + i * 0.05); m.visible = p > 0; m.position.y = H / 2 - (1 - p) * (H + 0.04); }); f.m.visible = t > b.up; b.planks.forEach((s, i) => { const p = span(t, s, 0.7, 'arrive') - span(t, b.out, 0.4); f.put(i, -1.85 + (i + 0.5) * gap, H - 0.05 - (1 - p) * (H + 0.1), 0, 0, (1 - p) * -0.5); }); f.done(); };
  },
  // ---- steps rise one after the other and the block climbs them
  stairs: (b, k) => {
    const all = b.items.map((q, i) => { const H = b.rise * (i + 1), m = solid(k, box(b.w, H, 1.15), [k.edge, k.edge, k.edge, k.edge, new THREE.MeshLambertMaterial({ map: painted(b.w, H, (g) => { g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, b.w * 1000, H * 1000); const z = Math.min(215, (b.w * 840) / (Math.max(...q.name.split(/\s+/).map((w) => wide(g, w, 100, TYPE.weight))) / 100)); wrap(g, q.name, b.w * 860, z, TYPE.weight).slice(0, 2).forEach((l, j) => write(g, l, b.w * 70, 95 + z * (0.72 + j * 1.05), z, TYPE.weight, PRINT)); }, 0.5) }), k.edge]); return { q, m, H, x: (i - (b.items.length - 1) / 2) * b.w }; });
    return (t) => all.forEach(({ q, m, H, x }, i) => { const p = span(t, q.at, 0.85, 'arrive') - span(t, b.out + i * 0.04, 0.45); m.visible = p > 0; m.position.set(x, H / 2 - (1 - p) * (H + 0.04), 0); });
  },
  // ---- a sundial: the shadow of the block goes round while the light moves
  time: (b, k) => {
    const n = b.marks.length, R = 2.75, flat = (geo: THREE.BufferGeometry, color: string, tex?: THREE.Texture) => { const m = new THREE.Mesh(geo.rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color, map: tex ?? null, transparent: true })); m.receiveShadow = true; m.position.y = 0.005; k.o.add(m); return m; }, ring = flat(new THREE.RingGeometry(R - 0.02, R + 0.02, 160), INK), ticks = Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2, big = i % Math.round(60 / Math.max(1, n)) === 0, m = flat(new THREE.PlaneGeometry(big ? 0.05 : 0.022, big ? 0.3 : 0.14), INK); m.position.set(Math.sin(a) * (R - (big ? 0.17 : 0.09)), 0.005, -Math.cos(a) * (R - (big ? 0.17 : 0.09))); m.rotation.y = -a; return m; });
    const names = b.marks.map((s, i) => { const a = (i / n) * Math.PI * 2, size = 0.42, g = document.createElement('canvas').getContext('2d') as G, w = wide(g, s, 420, TYPE.strong) / 1000 + 0.1, m = flat(new THREE.PlaneGeometry(w, size * 1.3), '#ffffff', painted(w, size * 1.3, (q) => write(q, s, 50, 420, 420, TYPE.strong, INK), 0.5)); m.position.set(Math.sin(a) * (R + 0.42 + (Math.abs(Math.sin(a)) * w) / 2), 0.005, -Math.cos(a) * (R + 0.42)); return m; });
    return (t) => { const p = stay(t, b.up, b.out), s = Math.max(0.001, p); for (const m of [ring, ...ticks, ...names]) m.visible = p > 0; ring.geometry.setDrawRange(0, 6 * Math.round(160 * s)); ticks.forEach((m, i) => { const q = Math.max(0.001, stay(t, b.up + 0.2 + i * 0.012, b.out)); m.scale.z = q; }); names.forEach((m, i) => { const q = Math.max(0.001, stay(t, b.up + 0.35 + i * 0.05, b.out)); m.scale.set(1, 1, q); }); };
  },
};

/** Builds the scenes of the stage. The answer poses them all. */
export const loadStage = (scene: THREE.Scene, { bricks, again }: NonNullable<Room['stage']>, img: Kit['img'], edge: THREE.Material, body: (t: number) => Body, block: THREE.Mesh) => {
  const all = bricks.map((b) => {
    const o = new THREE.Group(); o.position.set(b.spot.x, 0, b.spot.z); o.rotation.y = b.spot.yaw; scene.add(o); const c = Math.cos(b.spot.yaw), s = Math.sin(b.spot.yaw);
    const seen = (t: number): Body => { const w = body(t), x = w.x - b.spot.x, z = w.z - b.spot.z; return { ...w, x: c * x - s * z, z: s * x + c * z, yaw: w.yaw - b.spot.yaw }; };
    const pose = (MAKE[b.do] as (b: Brick, k: Kit) => (t: number) => void)(b, { o, img, body: seen, edge }), last = again && b.out >= again.back ? again : null, full = last ? last.leave : b.do === 'maze' ? b.fall - 0.05 : b.out - 0.45, w = seen(full), twin = again ? block.clone() : null; if (twin) { twin.position.set(w.x, w.y + w.h / 2, w.z); twin.rotation.y = w.yaw; twin.scale.set(w.w / KEEP.w, w.h / KEEP.h, w.d / KEEP.d); twin.visible = false; o.add(twin); }
    return { b, o, pose, full, twin, last };
  });
  return (t: number) => all.forEach(({ b, o, pose, full, twin, last }, i) => {
    const p = again && t >= again.at ? span(t, again.at + 0.07 * (all.length - 1 - i), 1, 'arrive') - span(t, again.back + 0.04 * i, 0.7, 'smooth') : 0; if (twin) twin.visible = p > 0;
    if (last && twin) { const down = span(t, last.back, 0.7, 'smooth'); twin.visible = t >= full; o.visible = t >= b.up - 0.2 && down < 1; o.position.y = -3.2 * down; if (o.visible) pose(Math.min(t, full)); } // the last scene never goes down: the block leaves it, and a copy stays
    else if (p > 0) { o.visible = true; o.position.y = -3.2 * (1 - p); pose(full); } else { o.visible = t >= b.up - 0.2 && t <= b.out + 1.6; o.position.y = 0; if (o.visible) pose(t); }
  });
};
