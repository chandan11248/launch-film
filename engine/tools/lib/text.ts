// Type without a browser: how wide words are, how to break and size them so they always fit, and when each one lands.
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { FACES, type Face, type FaceName } from '../../src/faces';
import type { Word } from '../../src/plan';
import { aloud } from './words';

type Font = { unitsPerEm: number; layout: (s: string, features: Record<string, boolean>) => { advanceWidth: number }; getVariation: (v: Record<string, number>) => Font };
const fk = createRequire(join(process.cwd(), 'package.json'))('fontkit') as { openSync: (f: string) => Font };
const load = (f: Face) => fk.openSync(join(process.cwd(), 'node_modules/@fontsource-variable', f.file)); let face: Face = FACES.modern, base = load(face); const cuts = new Map<number, Font>();
/** The typeface all widths are measured in from now on. */
export const setFace = (name: FaceName) => { face = FACES[name]; base = load(face); cuts.clear(); };
const weighed = (weight: number) => { let f = cuts.get(weight); if (!f) cuts.set(weight, (f = base.getVariation({ ...face.axes, wght: weight }))); return f; };
/** The browser joins no letters (Th, ff, tt) where they are spaced by hand, as they are everywhere here, so nothing may be measured with them joined. */
const APART = { liga: false, clig: false };
/** Width of a word in em: multiply by the size in pixels. */
export const em = (text: string, weight = face.weight, tracking = -0.035 + face.track) => { const f = weighed(weight); return f.layout(text, APART).advanceWidth / f.unitsPerEm + tracking * [...text].length; };
export const lineEm = (words: string[], weight?: number, tracking?: number, gap = 0.225 /* as src/type.tsx draws it: 0.175 and the room around the words */) => words.reduce((s, w) => s + em(w, weight, tracking), 0) + gap * (words.length - 1);

/** `*word*` is written in the accent colour. */
export const bare = (w: string) => w.replace(/\*/g, '');
export const LINE = 1.06;
export type Fit = { lines: string[][]; size: number };
/** Breaks a sentence into balanced lines and picks the size. Given a list, its line breaks are kept. */
/** A number stands at the end of a line and what it counts on the next one: "Friday, 5 / March". Costs a little when lines are chosen. */
export const torn = (lines: string[][]) => (lines.slice(0, -1).some((x) => /^\d[\d.,:]*\d$|^\d$/.test(bare(x[x.length - 1]))) ? 1.15 : 1);
export const fit = (show: string | string[], o: { max: number; width: number; height: number; lines: number; weight?: number; tracking?: number; gap?: number }): Fit => {
  const wide = (l: string[][]) => Math.max(...l.map((x) => lineEm(x.map(bare), o.weight, o.tracking, o.gap)));
  const size = (l: string[][]) => Math.min(o.max, o.width / wide(l), o.height / (l.length * LINE));
  if (Array.isArray(show)) { const l = show.map((x) => x.trim().split(/\s+/)); return { lines: l, size: Math.floor(size(l)) }; }
  // colour marks may span several words: *two words* -> *two* *words*
  let on = false; const words = show.trim().split(/\s+/).map((w) => { const open = on || w.startsWith('*'); if ((w.match(/\*/g) ?? []).length % 2) on = !on; return open ? `*${bare(w)}*` : w; });
  let best: Fit = { lines: [words], size: size([words]) };
  for (let k = 2; k <= Math.min(o.lines, words.length); k++) {
    let top: { l: string[][]; w: number } | null = null;
    const cut = (from: number, left: number, done: string[][]) => { if (left === 1) { const l = [...done, words.slice(from)], w = wide(l) * torn(l); if (!top || w < top.w) top = { l, w }; return; } for (let i = from + 1; i <= words.length - left + 1; i++) cut(i, left - 1, [...done, words.slice(from, i)]); };
    cut(0, k, []); const l = (top as unknown as { l: string[][] }).l, s = size(l); if (s > best.size * 1.04) best = { lines: l, size: s };
  }
  return { ...best, size: Math.floor(best.size) };
};

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '');
/** Which spoken word each word on screen belongs to: equal words first (one on screen may be several spoken, as in
 *  "SourceLamp" and "Source Lamp", or "200,000" and "two hundred thousand"), the rest by their place between them; words that
 *  nobody says at the beginning come right before the first one that is said. -1: nothing like it is said. */
export const match = (shown: string[], spoken: string[], pin: Record<string, string> = {}): number[] => {
  const a = shown.map((w) => norm(bare(w))), read = shown.map((w) => (/\d/.test(w) ? norm(aloud(bare(w))) : '')), b = spoken.map(norm), n = a.length, m = b.length, D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1)), from: ([number, number, number] | null)[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(null));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    if (D[i - 1][j] >= D[i][j - 1]) { D[i][j] = D[i - 1][j]; from[i][j] = [i - 1, j, -1]; } else { D[i][j] = D[i][j - 1]; from[i][j] = [i, j - 1, -1]; }
    for (let k = 1; k <= Math.min(9, j); k++) { const x = b.slice(j - k, j).join(''); if (x && (x === a[i - 1] || x === read[i - 1]) && D[i - 1][j - k] + x.length > D[i][j]) { D[i][j] = D[i - 1][j - k] + x.length; from[i][j] = [i - 1, j - k, j - k]; } }
  }
  const at = new Array<number>(n).fill(-1), end = new Array<number>(n).fill(-1); for (let i = n, j = m; i > 0 && j > 0; ) { const f = from[i][j]; if (!f) break; if (f[2] >= 0) { at[i - 1] = f[2]; end[i - 1] = j; } [i, j] = f; }
  if (at.every((x) => x < 0) && !Object.keys(pin).length) return at;
  for (let i = 0; i < n; i++) if (at[i] < 0) {
    let k = i; while (k < n && at[k] < 0) k++; const lo = i ? Math.max(end[i - 1], at[i - 1] + 1) : 0, hi = k < n ? at[k] : m, room = Math.max(0, hi - lo);
    for (let q = i; q < k; q++) { at[q] = room ? (i ? Math.min(hi - 1, lo + Math.floor(((q - i) * room) / (k - i))) : Math.max(0, hi - (k - q))) : Math.max(0, i ? at[i - 1] : hi); end[q] = at[q] + 1; } i = k - 1;
  }
  shown.forEach((w, i) => { const p = pin[bare(w)]; if (p) { const j = b.indexOf(norm(p)); if (j >= 0) at[i] = j; } });
  return at;
};
/** Words on screen with the second each one lands. `spoken`: [word, second]. Words nobody says follow from `else_`. */
export const time = (lines: string[][], spoken: [string, number][], else_: number, accent: string, pin?: Record<string, string>): { lines: Word[][]; synced: boolean } => {
  const flat = lines.flat(), at = match(flat, spoken.map((s) => s[0]), pin), synced = at.some((x) => x >= 0); let i = 0, t = else_, last = -1;
  return { synced, lines: lines.map((l) => l.map((w) => { const j = at[i++]; let s = synced ? spoken[j][1] : t; if (!synced) t += /[.!?]$/.test(bare(w)) ? 0.5 : 0.18; if (s < last + 0.05) s = last + 0.1; last = s; return { w: bare(w), at: +s.toFixed(4), ...(w.startsWith('*') ? { color: accent } : {}) }; })) };
};

const syllables = (w: string) => Math.max(1, (w.toLowerCase().replace(/[^a-z]/g, '').replace(/e$/, '').match(/[aeiouy]+/g) ?? ['a']).length);
/** Word times for a sentence nobody has recorded yet, at a calm narrator's pace. */
export const guess = (say: string) => { let t = 0; const words: [string, number][] = say.trim().split(/\s+/).map((w) => { const at = t; t += 0.12 + 0.15 * syllables(w) + (/[,;:]$/.test(w) ? 0.16 : 0); return [w, +at.toFixed(3)]; }); return { take: [0, +t.toFixed(3)] as [number, number], on: 0, words }; };

type Cmd = { command: string; args: number[] };
/** The outline of a word in em, "M x y L x y Q ...", y upwards, for letters that stand in the room. */
export const outline = (text: string, weight = face.strong, tracking = -0.03 + face.track): { d: string; w: number } => {
  const f = weighed(weight) as unknown as { unitsPerEm: number; layout: (s: string, features: Record<string, boolean>) => { glyphs: { path: { commands: Cmd[] } }[]; positions: { xAdvance: number; xOffset: number }[] } }, u = f.unitsPerEm, run = f.layout(text, APART), out: string[] = []; let x = 0;
  run.glyphs.forEach((g, i) => { for (const { command: c, args } of g.path.commands) { const k = { moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C' }[c]; if (k) out.push(k, ...args.map((v, j) => `${+((j % 2 ? v : v + x + run.positions[i].xOffset) / u).toFixed(4)}`)); } x += run.positions[i].xAdvance + tracking * u; });
  return { d: out.join(' '), w: x / u - tracking };
};
export const strong = () => face.strong;
