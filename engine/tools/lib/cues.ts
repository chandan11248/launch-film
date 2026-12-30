// Everything that can be heard, and where in the picture it happens, read from the finished plan and its own cameras. So a
// sound can never drift from what makes it.
import { fly, hookShot, local, walk } from '../../src/camera';
import { chain } from '../../src/chain';
import type { Cast } from '../../src/cast';
import { ART, floor, toWorld, trail } from '../../src/floor';
import type * as P from '../../src/plan';
import type { Shot } from '../../src/render3d';
import type { Fx } from './stage';

type V = readonly [number, number, number];
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a: V) => Math.sqrt(dot(a, a)), r = (x: number) => +x.toFixed(4);
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a: V): V => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
/** Where a point is heard: x -1..1 across the picture (beyond that: outside it), and how far away it is. */
const heard = (s: Shot, p: V) => { const f = unit(sub(s.look, s.eye)), side = unit(cross(f, [0, 1, 0])), d = sub(p, s.eye), z = Math.max(0.2, dot(d, f)); return { x: +(dot(d, side) / (z * Math.tan((s.fov * Math.PI) / 360) * (16 / 9))).toFixed(3), d: +len(d).toFixed(2) }; };

export const cues = (p: P.Plan, casts: Record<string, Cast>, sweeps: [number, number][], checks: [number, number][], fx: (Fx & { spot: P.Spot })[] = []) => {
  const { hook: h, terminal: T, room: R } = p, cam3 = walk(R.camera), place = (t: number, q: { x: number; z: number }, y: number) => heard(cam3(t), [q.x, y, q.z]);
  const one = h && (() => {
    const { N, stands, hitAt, riseAt, WAVE } = chain(h.copies), cam = hookShot(h), all = Array.from({ length: N - 1 }, (_, i) => i + 1);
    return { ...h, page: undefined, wave: WAVE, slab: r(h.rise + 1.2), knock: r(h.tip + WAVE + 0.3), strokes: h.strike === null ? [] : h.page.title.map((_, i) => r((h.strike as number) + i * 0.085)),
      rises: all.map((i) => { const t = h.rise + riseAt(i) + 0.03; return { t: r(t), ...heard(cam(t), [stands[i].x, 0.5, stands[i].z]) }; }), hits: all.map((i) => { const t = h.tip + hitAt[i]; return { t: r(t), ...heard(cam(t), [stands[i].x, 0.8, stands[i].z]) }; }) };
  })();
  const during = <X,>(f: (c: Cast) => { t: number; v: X }[]) => (T?.reels ?? []).flatMap((q, i, all) => { const end = all[i + 1]?.at ?? p.t3; return q.speed ? f(casts[q.cast]).map((x) => ({ ...x, t: r(q.at + (x.t - q.t0) / q.speed) })).filter((x) => x.t >= q.at - 0.001 && x.t < end && x.t >= p.t2) : []; });
  const kind = (k: string) => (k.length > 1 && !k.startsWith('\x1b[') ? 'paste' : k.startsWith('\x1b[200~') ? 'paste' : k === '\r' ? 'enter' : k === ' ' ? 'space' : 'key');
  const two = T && { keys: during((c) => c.inputs.map(([t, v]) => ({ t, v }))).map((x) => ({ t: x.t, k: kind(x.v) })), prints: during((c) => c.frames.map((f) => ({ t: f.t, v: 0 }))).map((x) => x.t).filter((t) => checks.some(([a, b]) => t > a && t < b - 0.25)), marks: T.marks.map((m) => ({ t: m.at, len: m.len, cut: T.cuts.some((c) => Math.abs(c - (m.at - 0.12)) < 0.02) })), sweeps: sweeps.map(([t, g]) => [r(t), g]), dive: r(T.moves[T.moves.length - 1].at) };
  const F = { ...floor(R.logo, R.screens.length, R.pictures?.before.length ?? 0), ...(R.stage ? { screens: R.stage.screens, pictures: R.stage.pictures } : {}) }, A = R.pictures, slab = F.slab, moves = R.camera.steps.filter((s, i) => i > 0 && s.at > p.t3 + 0.1 && s.at < p.card - 6.4 * p.beat && (s.ease ?? 'swoop') === 'swoop').map((s) => r(s.at)), crane = R.camera.steps[R.camera.steps.length - 3];
  const taps = R.screens.flatMap((s) => s.pointer.flatMap((q, j) => (q.down ? [{ t: r(q.t), len: s.pointer[j + 1]?.held ? r(s.pointer[j + 1].t - q.t) : 0, how: s.changes.find((c) => Math.abs(c.t - q.t) < 0.1)?.how ?? 'cut' }] : [])));
  const heardAt = fx.filter((x) => x.t < p.end).sort((a, b) => a.t - b.t).map(({ spot, at, ...x }) => { const q = local(spot, at[0], at[2]); return { ...x, t: r(x.t), ...place(x.t, q, at[1]) }; });
  const xOf = (d: string, at: number) => trail(d, 8).map((q, i) => place(at + (i / 8) * R.ink.len, q, 0).x);
  const three = {
    fx: heardAt,
    screens: R.screens.map((s, i) => ({ t: s.up, ...place(s.up + 0.35, F.screens[i], 0.2) })), scrolls: R.screens.flatMap((s) => (s.scroll ? [{ t: s.scroll.at, len: s.scroll.len }] : [])), drags: taps.filter((q) => q.len), clicks: taps.filter((q) => !q.len), moves, crane: { t: crane.at, len: crane.len },
    art: A && { ups: F.pictures.map((q, i) => ({ t: r(A.up + i * 0.055), ...place(A.up + i * 0.055 + 0.3, q, ART * 0.4) })), turns: F.pictures.map((q, i) => ({ t: r(A.turn + i * 0.1282), ...place(A.turn + i * 0.1282 + 0.3, q, ART * 0.48) })), down: A.down },
    ink: { at: R.ink.at, len: R.ink.len, paths: R.logo.kind === 'strokes' ? R.logo.strokes.map((s, i) => xOf(s.d, R.ink.at[i])) : [[-0.4, -0.2, 0, 0.2, 0.4]], dot: R.ink.dot, dotX: place(R.ink.dot, R.logo.dot ? toWorld(R.logo.dot[0], R.logo.dot[1]) : slab, 0).x },
  };
  return { END: p.end, T2: p.t2, T3: p.t3, BEAT: p.beat, card: p.card, music: p.music, voice: p.voice, one, two, three };
};
