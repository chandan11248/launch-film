// Turns film.json, the voice, the recordings and the screens into data/plan.json (when and where everything happens) and
// data/cues.json (everything that can be heard). All timing rules of the film are in this file. Run: npm run plan
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { CH, CW, facing, fly, hookShot, local, rowAt, walk } from '../src/camera';
import { cursorAt, frameAt, rowText, type Cast } from '../src/cast';
import { chain } from '../src/chain';
import { contrast, mix, readable } from '../src/colour';
import { BASE, FACES } from '../src/faces';
import { ARCS, floor, SCREEN, toWorld, trail } from '../src/floor';
import type * as P from '../src/plan';
import { cues } from './lib/cues';
import { bad, digits, hint, asked, readFilm, taken, report, shown, type Line } from './lib/film';
import { above, frame, named, put as at_, SCENES, station, view, type Fx, type Web } from './lib/stage';
import { bare, fit, guess, lineEm, LINE, setFace, time } from './lib/text';
// @ts-ignore
import { reader } from './lib/voices.mjs';
import { short } from './lib/words';

process.on('uncaughtException', (e) => { console.log(`\nSTOP  Something in film.json, terminal.json or shots.json is not as expected: ${e.message}\n      FIX: compare your files with film.example.json, terminal.example.json and shots.example.json, field by field`); process.exit(1); });
const film = readFilm(), type = film.look?.type && film.look.type in FACES ? film.look.type : 'modern', face = FACES[type]; setFace(type); const json = (f: string) => JSON.parse(readFileSync(f, 'utf8')), r = (x: number) => +x.toFixed(4);
/** Words that stand on the upper edge of a picture, in one row: their lines, and their size when they are as wide as the picture. */
const row = (l: Line) => { const f = fit([Array.isArray(l.show) ? l.show.join(' ') : (l.show as string)], { max: 1, width: 9, height: 9, lines: 1 }), wide = l.do === 'pictures' ? 4.2 : SCREEN.w; return { lines: f.lines, size: wide / lineEm(f.lines[0].map(bare), undefined, undefined, 0.2) }; };
film.room.lines.forEach((l, i) => { if (l.show && ['screen', 'pictures'].includes(l.do) && row(l).size < 0.135) bad(`room line ${i + 1}`, `"show" has ${shown(l).length} letters; it stands on one line on top of the picture and would be too small`, 'at most about 26 letters: choose the 2 to 5 words that matter most', [`room.${i + 1}.show`, short(shown(l), 6, 26)]); });
const tracks = { ...json('tools/tracks.json'), ...(existsSync('music.json') ? json('music.json') : {}) } as Record<string, { bpm: number }>, music = film.music ?? 'autofahren'; if (!tracks[music]) { bad('music', `there is no track "${music}"`, `use one of: ${Object.keys(tracks).join(', ')}; or add your own file with: npm run music -- add NAME FILE.mp3`); report(); }
report(process.argv[2] === 'check'); if (process.argv[2] === 'check') process.exit(0); // mistakes in film.json itself come first; with "check" that is all, before anything is recorded for it
const FPS = 60, BEAT = 60 / tracks[music].bpm;

// ---- colours: the accent block has to stand out on every floor of this film, and marked words from the black ones ----------
const LIGHT = '#f4f3ef', BLACK = '#141413', NIGHT = '#10100f', DIM = '#a5a39b', night = film.look?.floor === 'night', PAPER = night ? '#222225' : film.look?.floor === 'tint' ? mix(film.accent.toLowerCase(), '#ffffff', 0.84) : LIGHT, INK = night ? LIGHT : BLACK, GREY = night ? DIM : '#6d6b64';
let accent = film.accent.toLowerCase();
const strong = (() => { const v = [1, 3, 5].map((i) => parseInt(accent.slice(i, i + 2), 16)); return Math.max(...v) - Math.min(...v) > 130; })(); // a strong colour stands out on paper by itself, even a light one
const dark = night || !!film.terminal, least = dark ? 3.2 : 2.2; if (contrast(accent, NIGHT) < least) accent = readable(accent, NIGHT, dark ? 3.6 : 2.4); if (contrast(accent, PAPER) < (strong ? 1.15 : 1.7)) accent = readable(accent, PAPER, strong ? 1.3 : 1.9);
if (accent !== film.accent.toLowerCase()) hint('accent', `${film.accent} ${contrast(film.accent, NIGHT) >= least ? 'cannot be seen on the paper' : dark ? 'cannot be seen on the dark floor' : 'can hardly be told from black'}, so the film uses ${accent}. If the brand has a second colour that is strong and neither very dark nor very light, use that instead`);
const onNight = readable(accent, NIGHT, 4.5), onPaper = readable(accent, PAPER, 3);
const look = { paper: PAPER, ink: INK, night: NIGHT, accent, grey: GREY, dim: DIM, label: contrast(BLACK, accent) >= contrast(LIGHT, accent) ? BLACK : LIGHT, type };

// ---- the voice: measured where it is recorded, estimated where it is not ----------------------------------------------------
type Take = { say: string; take: [number, number]; on: number; words: [string, number][] };
const made = existsSync('data/voice.json') ? (json('data/voice.json') as { lines: Take[]; reader?: string }) : null, takes = made && (made.reader ?? reader(film.voice)) === reader(film.voice) ? made.lines : [], key = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const phrases: P.Phrase[] = [], missing: string[] = []; let quiet = -9; // the second at which the narrator last stopped
const spoken = (l: Line) => takes.find((v) => key(v.say) === key(l.say ?? '')) ?? { say: l.say ?? '', ...guess(l.say ?? '') };
const lasts = (l: Line) => { if (!l.say) return 0; const v = spoken(l); return v.take[1] - v.on; };
type Said = { at: number; end: number; words: [string, number][] };
/** The narrator says a line: at second `t`, or as soon as the line before is over. */
const speak = (id: string, l: Line, t: number): Said | null => {
  if (!l.say) return null; const v = spoken(l), at = Math.max(t, quiet + 0.2) + (l.wait ?? 0), words = v.words.map(([w, o]): [string, number] => [w, r(at + o)]); if (!takes.includes(v as Take)) missing.push(id);
  const end = at + v.take[1] - v.on; quiet = end + (l.hold ?? 0); phrases.push({ id, say: l.say, t: r(at), from: v.take[0], to: v.take[1], on: v.on, gain: l.gain ?? 0, words }); return { at, end, words };
};
const wordAt = (s: Said, l: Line, where: string) => { if (!l.on) return s.words[s.words.length - 1][1]; const w = s.words.find(([x]) => key(x) === key(l.on as string)); if (!w) { bad(where, `"on": "${l.on}" is not a word of "say"`, `use one of: ${s.words.map((x) => key(x[0])).join(', ')}`); return s.at; } return w[1]; };

// ---- words on screen ------------------------------------------------------------------------------------------------------------
const blocks: P.Block[] = [];
type Box = { act: P.Block['act']; where: string; max: number; width: number; height: number; lines: number; y?: number; bottom?: number; middle?: number; dark?: boolean; from?: number; align?: 'left' | 'center' };
/** Sets a line's words large: size and line breaks fit the box, each word lands when it is spoken. */
const put = (l: Line, s: Said | null, t: number, o: Box): P.Block | null => {
  if (!l.show) return null;
  const f = fit(l.show, o), size = Math.min(l.size ?? 1e9, f.size), h = f.lines.length * size * LINE; if (size < 56) bad(o.where, `"show" would only be ${size} pixels high`, 'use fewer or shorter words'); if (l.size && l.size > f.size) hint(o.where, `"size": ${l.size} does not fit; ${f.size} is the largest that does`);
  const lines = time(f.lines, s?.words ?? [], s?.at ?? t, o.dark ? onNight : onPaper, l.sync).lines; if (o.from !== undefined) { let k = 0; for (const w of lines.flat()) w.at = r(Math.max(w.at, o.from + 0.17 * k++)); }
  const b: P.Block = { act: o.act, x: 160, y: r(o.y ?? (o.bottom !== undefined ? o.bottom - h : (o.middle as number) - h / 2)), size, color: o.dark ? LIGHT : INK, lines, ...(o.align === 'center' ? { align: 'center' as const, width: 1600 } : {}) }; blocks.push(b); return b;
};
const words = (b: P.Block | null) => b?.lines.flat() ?? [], first = (b: P.Block | null, or: number) => words(b)[0]?.at ?? or, last = (b: P.Block | null) => words(b)[words(b).length - 1]?.at ?? -9;
/** The words go at second t, but never before they could be read. */
const leave = (b: P.Block | null, t: number) => { if (b && b.out === undefined) b.out = r(Math.max(t, last(b) + 0.35 - 0.025 * (words(b).length - 1))); }; // the last word leaves last, so it still stands for 0.35 s
/** Seconds between a block starting to leave and other words landing in its place. */
const swap = (b: P.Block | null) => 0.34 + 0.025 * Math.max(0, words(b).length - 1) + 0.13, after = (b: P.Block | null) => (b ? last(b) + 0.35 + swap(b) : -9);
const note = (act: P.Block['act'], text: string | undefined, y: number, at: number, out: number, dark = false) => { if (text) blocks.push({ act, x: 164, y: r(y), size: 36, weight: face.light, tracking: r(-0.012 + face.track), color: dark ? DIM : GREY, out: r(out), lines: [text.trim().split(/\s+/).map((w, i) => ({ w, at: r(at + i * 0.07) }))] }); };

// ---- the hook --------------------------------------------------------------------------------------------------------------------
let t2 = film.hook ? 0 : film.terminal ? -0.1 : -0.4, hook: P.Hook | null = null; // without a hook the film begins on its way out of the block: the first frame is never a plain colour
if (film.hook) {
  const L = film.hook.lines, id = (l: Line) => `hook-${L.indexOf(l) + 1}`, where = (l: Line) => `hook line ${L.indexOf(l) + 1}`, get = (d: string) => L.find((l) => l.do === d), pages = L.filter((l) => l.do === 'page');
  const many = get('many') as Line, pass = get('time'), hit = get('strike'), ask = get('question') as Line; if (!many || !ask || !pages.length) report();
  const box = { act: 'hook' as const, max: 124, width: 830, height: 420, lines: 3, middle: 470 }, rest = Math.min(...pages.slice(1).filter((l) => l.show).map((l) => fit(l.show as string, box).size), 124); // the later lines share one size
  let t = 0.35, was: P.Block | null = null;
  pages.forEach((l, i) => { const v = spoken(l), k = l.show ? time([[shown(l).split(/\s+/)[0]]], v.words, 0, INK).lines[0][0].at : 9, s = speak(id(l), l, Math.max(t, after(was) - k)) as Said, b = put(l, s, t, { ...box, where: where(l), max: i ? rest : 124 }); if (b) { leave(was, first(b, s.at) - swap(was)); was = b; } t = quiet + 0.3; });
  const n = digits(shown(many)).map(Number).find((x) => x >= 20 && x <= 700), copies = film.hook.copies ?? n ?? 542; if (film.hook.copies && n && n !== film.hook.copies) bad('hook.copies', `the picture would show ${film.hook.copies} pages while the words say ${n}`, `write "copies": ${n}, or leave it out`);
  const { WAVE } = chain(copies), m = speak(id(many), many, t + 0.3) as Said, rise = m.at - 0.55; leave(was, rise - 0.05);
  const mb = put(many, m, t, { act: 'hook', where: where(many), max: 112, width: 1600, height: 130, lines: 1, y: 84 }); t = quiet;
  let years: number | null = null, strike: number | null = null;
  if (pass) { const s = speak(id(pass), pass, Math.max(t + 0.5, rise + 3.05)); years = s ? s.at - 0.15 : Math.max(t + 0.35, rise + 2.9); t = s ? quiet : years + 0.6; }
  if (hit) { const at = Math.max(t + 0.7, (years !== null ? years + 1.5 : rise + 4.95) - lasts(hit) * 0.5), s = speak(id(hit), hit, at) as Said; strike = wordAt(s, hit, where(hit)) - 0.04; t = quiet; }
  const tip = Math.max(t + 0.5, strike !== null ? strike + 1.22 : years !== null ? years + 2.7 : rise + 6.1), gone = years ?? (strike ?? tip - 1.225) - 0.35 - 1.725;
  leave(mb, gone - 0.1); note('hook', many.note, 84 + (mb?.size ?? 0) * LINE + 19, last(mb) + 0.35, (mb?.out ?? gone) + 0.1);
  const q = speak(id(ask), ask, tip + WAVE + 0.85) as Said, qb = put(ask, q, q.at, { act: 'hook', where: where(ask), max: 136, width: 900, height: 300, lines: 2, y: 118 }), dive = Math.max(quiet + 0.23, last(qb) + 0.55); leave(qb, dive - 0.02);
  t2 = dive + 0.9; const { source: _, ...page } = film.hook.page; hook = { page, copies, rise: r(rise), years: years === null ? null : r(years), strike: strike === null ? null : r(strike), tip: r(tip), dive: r(dive), end: r(t2) };
}

// ---- the terminal --------------------------------------------------------------------------------------------------------------
type Session = Cast & { steps: { type: number; enter: number; settled: number }[] };
const sessions: Record<string, Session & { text: string[] }> = {};
const session = (name: string, where: string) => {
  if (sessions[name]) return sessions[name]; const f = `public/casts/${name}.json`; if (!existsSync(f)) { bad(where, `there is no recording "${name}"`, `add "${name}" to terminal.json and run: npm run record -- ${name}`); report(); }
  const c = json(f) as Session; return (sessions[name] = { ...c, text: c.pool.map((_, i) => rowText(c, i)) });
};
/** Where and when a text is on a recorded screen: from its first complete print to the moment it is gone. */
const find = (c: Session & { text: string[] }, text: string, from: number) => {
  const ids = new Map<number, number>(); c.text.forEach((s, i) => { const k = s.indexOf(text); if (k >= 0) ids.set(i, k); }); if (!ids.size) return null;
  let on: { t: number; row: number; col: number } | null = null, gone = 1e9; for (const f of c.frames) { if (f.t < from) continue; const y = f.r.findIndex((q) => ids.has(q)); if (y >= 0 && !on) on = { t: f.t, row: y, col: ids.get(f.r[y]) as number }; if (y < 0 && on) { if (f.t - on.t < 0.6) on = null; else { gone = f.t; break; } } }
  return on ? { ...on, gone } : null;
};
const nearest = (c: Session & { text: string[] }, text: string, from: number) => {
  const grams = (s: string) => new Set(Array.from({ length: Math.max(0, s.length - 2) }, (_, i) => s.toLowerCase().slice(i, i + 3))), g = grams(text), seen = new Set<number>(); for (const f of c.frames) if (f.t >= from) f.r.forEach((q) => seen.add(q));
  return [...seen].map((i) => ({ s: c.text[i].trim(), k: [...grams(c.text[i])].filter((x) => g.has(x)).length })).filter((x) => x.s && x.k).sort((a, b) => b.k - a.k).slice(0, 4).map((x) => x.s);
};
let terminal: P.Terminal | null = null, t3 = t2; const enters: number[] = [], /** camera moves one can hear: second, level */ sweeps: [number, number][] = [], /** while the machine works */ checks: [number, number][] = [];
if (film.terminal) {
  const T = film.terminal, B = (n: number) => t2 + n * BEAT, beat = (t: number) => (t - t2) / BEAT, up = (t: number, k = 1) => B(Math.ceil((beat(t) - 0.25) / k) * k);
  const moves: P.Move[] = [], reels: (P.Reel & { stop: number })[] = [], cuts: number[] = [], marks: (P.Mark & { text: string; c: string })[] = [], blur: P.Terminal['blur'] = [], focus: P.Terminal['focus'] = [], used: Record<string, number> = {};
  let s = t2, was: P.Block | null = null, name = T.recording, step = { type: 0, enter: 0, settled: 0 }, since = 0, place = { x: 34, y: 10, w: 84 }, haze: number | null = null, view: P.View | null = null;
  const reel = (at: number, cast: string, t0: number, speed: number, stop = 1e9) => { for (let i = reels.length - 1; i >= 0 && reels[i].at > at - 0.02; i--) reels.pop(); reels.push({ at: r(at), cast, t0: r(t0), speed, stop }); };
  const now = (t: number) => { const q = reels[reels.length - 1]; return q ? q.t0 + (t - q.at) * q.speed : 0; };
  const next = (c: Session, t: number) => c.steps.find((q) => q.type > t + 0.05)?.type ?? 1e9;
  /** The way out begins at t at the earliest: the cut falls on the first beat of a bar, and the dive takes 1.5 to 2.1 seconds. */
  const way = (t: number) => { t3 = B(Math.ceil((beat(t + 1.5) - 0.05) / 4) * 4); return Math.max(t, t3 - 2.1); };
  const clear = (t: number) => { if (haze !== null) { blur.push([r(haze), r(haze + 0.8), r(t - 0.42), r(t - 0.02)]); haze = null; } };
  T.lines.forEach((l, i) => {
    const id = `terminal-${i + 1}`, where = `terminal line ${i + 1}`, before = T.lines[i - 1]?.do, end = i === T.lines.length - 1, cut = before === 'mark' && l.do !== 'think';
    if (l.do === 'type' || l.recording) { name = l.recording ?? T.recording; }
    const c = session(name, where), box = { act: 'terminal' as const, where, dark: true, max: 176, width: 1600, height: 380, lines: 2 };
    if (l.do === 'type') {
      const k = l.step ?? (used[name] ?? 0) + 1; used[name] = k; step = c.steps[k - 1]; if (!step) { bad(where, `the recording "${name}" has only ${c.steps.length} typed command${c.steps.length === 1 ? '' : 's'}`, `every "type" line uses the next step of the recording; add a step to terminal.json and record again, or name the step: "step": 1`); report(); }
      const [cx, cy] = cursorAt(c, step.type - 0.02), cols = Math.max(cx, cursorAt(c, step.enter - 0.01)[0]), len = step.enter - step.type; since = step.enter;
      if (!i || end) { // the command alone, big: the way in and the way out
        const w = Math.max(36, (cols + 5) / 0.86), k2 = w / 36, to = { x: r(w / 2 - 4 * k2), y: r(cy + 0.5 - 1.9 * k2), w: r(w), turn: 0 }, v = Math.max(1, len / (i ? 2 : 2.4)), box1 = { ...box, max: 158, height: 180, lines: 1, bottom: 403 };
        if (!i) {
          view = { x: cx + 0.5, y: cy + 0.5, w: 0.8, tilt: 0.5, turn: 0 }; moves.push({ at: r(t2), len: 1.15, to: { ...to, tilt: 16 }, ease: 'emerge' }); reel(t2 - 1, name, step.type - 0.01, 0); reel(B(2), name, step.type - 0.0085, r(v), next(c, step.type));
          const said = speak(id, l, t2 + 1.2), enter = B(2) + len / v; was = put(l, said, t2 + 1.2, box1); enters.push(enter); s = up(Math.max(last(was) + 0.35, enter + 0.5));
        } else {
          cuts.push(r(s)); clear(s); leave(was, s - 0.38); moves.push({ at: r(s), len: 0.001, to: { ...to, tilt: 12 } }); if (frameAt(c, step.type).r.some((q, y) => y !== cy && c.text[q].trim())) focus.push({ row: [[0, cy]], from: r(s - 0.41), to: 1e6, amount: 1 }); const enter = s + 0.2 + len / v; reel(s, name, step.type - 0.2 * v, r(v)); reel(enter + 0.15, name, step.enter + 0.02, 0);
          const said = speak(id, l, s + 0.07), b = put(l, said, s + 0.17, box1), dive = way(Math.max(enter + 0.35, last(b) + 0.45)); leave(b, dive + 0.1); enters.push(enter);
          const [x, y] = cursorAt(c, step.enter + 0.02); moves.push({ at: r(dive), len: r(t3 - dive), to: { x: x + 0.5, y: y + 0.5, w: 0.8, tilt: 0.5, turn: 0 }, ease: 'dive' });
        }
      } else {
        const v = Math.max(1, len / 3.4), d = len / v, start = up(s + d) - d < s - 0.1 ? up(s + d + BEAT) - d : up(s + d) - d, enter = start + d, x0 = Math.max(17.4, cx - 7.6), said = speak(id, l, Math.max(s + 0.4, enter + 0.6 - lasts(l)));
        leave(was, s - (cut ? 0.38 : 0.25 * BEAT)); was = null; clear(s); if (cut) cuts.push(r(s)); moves.push({ at: r(cut ? s : s - 0.35 * BEAT), len: cut ? 0.001 : 1.05, to: { x: r(x0), y: cy + 0.3, w: 42, tilt: 10, turn: 0 } }); if (!cut) sweeps.push([s - 0.35 * BEAT, -23]);
        reel(start, name, step.type, r(v)); if (v > 1) reel(enter, name, step.enter, 1, next(c, step.enter)); else reels[reels.length - 1].stop = next(c, step.enter);
        if (cols > x0 + 16) { let q = step.type; while (q < step.enter && cursorAt(c, q)[0] < x0 + 11) q += 0.02; const w = cols + 10, at = Math.max(s + 0.5, start + (q - step.type) / v - 0.08); moves.push({ at: r(at), len: 0.8, to: { x: r(Math.max(x0, w / 2 - 3.6)), y: cy - 0.1, w } }); sweeps.push([at, -27]); }
        // after Enter the camera draws back to where the answer appears
        const a = frameAt(c, step.enter).r, z = frameAt(c, Math.min(step.settled, step.enter + 6)).r, ch = a.map((q, y) => (q !== z[y] ? y : -1)).filter((y) => y >= 0), mid = ch.length ? (ch[0] + ch[ch.length - 1]) / 2 : cy; place = { x: 34, y: r(Math.min(cy + 8, Math.max(cy - 9, mid + 1))), w: 84 };
        moves.push({ at: r(enter - 0.05), len: 1, to: { ...place, tilt: 12 } }); sweeps.push([enter - 0.05, -25]); enters.push(enter); s = Math.max(enter + 0.7, (said ? quiet : 0) + 0.4);
      }
    } else if (l.do === 'wide') {
      const at = Math.max(now(s), Math.min(step.settled, next(c, step.enter) - 0.3)), rows = frameAt(c, at).r.map((q) => c.text[q].trimEnd().length), w = Math.min(122, Math.max(62, 1.27 * Math.max(...rows), 2.65 * (rows.length - [...rows].reverse().findIndex((n) => n))));
      if (cut) cuts.push(r(s)); clear(s); leave(was, cut ? s - 0.38 : s - 0.1 * BEAT); moves.push({ at: r(cut ? s : s - 0.3 * BEAT), len: cut ? 0.001 : 1.5, to: { x: r(0.046 * w), y: r(0.118 * w), w: r(w), tilt: 45, turn: -18 } }); if (!cut) sweeps.push([s - 0.3 * BEAT, -21]);
      if (at > now(s) + 0.05) reel(s, name, at - 0.2, 1, next(c, step.enter)); const said = speak(id, l, s + 0.5); was = put(l, said, s + 0.5, { ...box, max: 100, width: 700, height: 470, lines: 5, middle: 534 });
      const low = was ? was.y + was.lines.length * was.size * LINE + 54 : 800, start = s; s = Math.max(up(quiet - 0.3), up(last(was) + 0.35), up(s + 4 * BEAT)); note('terminal', l.note, low, start + 2 * BEAT, s - 0.25 * BEAT, true);
    } else if (l.do === 'think') {
      const again = before === 'think'; if (!again) { moves.push({ at: r(s), len: 1.2, to: { x: place.x, y: r(place.y - 0.6), w: 96, tilt: 22, turn: 0 } }); haze = s + 0.1; sweeps.push([s, -28]); }
      const said = speak(id, l, again ? quiet + 0.65 : s + 0.2), at = said?.at ?? s + 0.2; const b = put(l, said, at, { ...box, middle: 516 }); leave(was, Math.min(at - 0.2, first(b, at) - swap(was))); was = b; s = Math.max(quiet, last(was) + 0.6) + 0.4;
    } else {
      const text = l.text as string, hit = find(c, text, before === 'mark' && !T.lines[i - 1].recording ? Math.max(since, now(s) - 0.2) : since) ?? find(c, text, since);
      if (!hit) { const rows = nearest(c, text, since); bad(where, `"text" is not on the recorded screen: "${text}" never stands on one row of "${name}" after its command`, `copy the words exactly as they are printed, from one row. ${rows.length ? 'The most similar rows are:' : `Nothing similar was printed. To see the screen: npm run screen -- ${name}`}${rows.map((x) => `\n        ${x}`).join('')}`, rows.length && [...rows[0]].length <= 48 ? [`terminal.${i + 1}.text`, rows[0]] : undefined); return; }
      const row = c.text[frameAt(c, hit.t).r[hit.row]], pad = hit.col > 0 && row[hit.col - 1] === ' ' && (row[hit.col + text.length] ?? ' ') === ' ' ? 1 : 0, x = hit.col - pad, n = [...text].length + 2 * pad, w = Math.max(44, (n + 3) / 0.8), k = w / 44, again = before === 'mark'; if (n > 50) bad(where, `"text" is ${text.length} letters long`, 'cover at most 48 letters: the part that matters');
      const wait = Math.min(2.2, Math.max(0.35, hit.t - step.enter)), M = again ? s : before === 'think' ? up(Math.max(quiet + 0.6, last(was) + 1.1), 4) : before === 'type' ? up(Math.max(enters[enters.length - 1] + wait, quiet - 0.4)) : up(Math.max(quiet + 0.5, last(was) + 1.1));
      if (again) { cuts.push(r(M)); const done = c.frames[c.frames.length - 1].t; reel(M, name, Math.max(hit.t, 0), r(Math.min(3.4, Math.max(1, (Math.min(done, next(c, hit.t), hit.gone) - hit.t) / (4 * BEAT)))), Math.min(hit.gone, next(c, hit.t))); }
      else if (now(M) < hit.t || now(M) > hit.gone - 0.1) { const pre = Math.max(0, Math.min(4 * BEAT, hit.t - step.enter - 0.05, M - Math.max(enters[enters.length - 1] + 0.5, reels[reels.length - 1].at))); if (pre > 0.1) { reel(M - pre, name, hit.t - pre, 1); checks.push([M - pre, M]); } reel(M, name, hit.t, 1, Math.min(hit.gone, next(c, hit.t))); }
      else { reels[reels.length - 1].stop = Math.min(reels[reels.length - 1].stop, hit.gone); if (before === 'type') checks.push([enters[enters.length - 1] + 0.1, M]); }
      moves.push({ at: r(again ? M : M - 0.55), len: again ? 0.001 : 0.75, to: { x: r(x + 0.4167 * w), y: r(hit.row + (l.show ? 2.4 : 1.2) * k), w: r(w), tilt: 9, turn: 0 } }); if (!again) sweeps.push([M - 0.55, -20]);
      clear(M); leave(was, M - (again ? 0.38 : 0.62)); const said = speak(id, l, M + (again ? 0.3 : 0.84)); was = put(l, said, M + 0.5, { ...box, max: 176, height: 190, lines: 1, y: 690 });
      s = Math.max(up(quiet + 0.1), up(last(was) + 0.7), M + 4 * BEAT); marks.push({ at: r(again ? M + 0.12 : M - 0.42), until: r(s), x, y: [[0, hit.row]], n, len: again ? 0.6 : 0.44, text, c: name }); if (!again || l.show) focus.push({ row: [[0, hit.row]], from: r(again ? M - 0.41 : M - 0.05), to: r(s) });
      if (T.lines[i + 1]?.do === 'think') marks[marks.length - 1].until = r(s - 0.1);
    }
    if (end && l.do !== 'type') { // no way out was typed: into the block where it is
      const m = l.do === 'mark' ? marks[marks.length - 1] : null, dive = way(up(Math.max(quiet + 0.3, s - BEAT))), q = reels[reels.length - 1], rec = Math.max(q.t0, Math.min(now(dive), q.stop - 0.05)), row = m ? frameAt(c, rec).r.findIndex((k) => c.text[k].includes(m.text)) : -1, [x, y] = m ? [m.x + m.n / 2 - 0.5, row < 0 ? m.y[0][1] : row] : cursorAt(c, rec); reel(dive, name, rec, 0); /* the recording stands still from here, so the block is where the camera goes */ if (m) m.until = r(t3 + 1); for (const f of focus) if (f.to >= s - 0.01) f.to = r(t3 + 1);
      clear(dive + 0.3); leave(was, dive + 0.05); moves.push({ at: r(dive), len: r(t3 - dive), to: { x: x + 0.5, y: y + 0.5, w: 0.8, tilt: 0.5, turn: 0 }, ease: 'dive' });
    }
  });
  report();
  // a recording never runs into its next command, or past the moment a highlighted text is gone: it is stretched, but typing keeps its pace
  for (let i = 0; i < reels.length; i++) {
    const q = reels[i], until = reels[i + 1]?.at ?? t3 + 0.3, long = until - q.at; if (!q.speed || q.t0 + long * q.speed <= q.stop - 0.04) continue;
    const typed = sessions[q.cast].steps.find((x) => x.enter > q.t0 && x.enter < q.stop - 0.04), at = typed ? q.at + (typed.enter + 0.02 - q.t0) / q.speed : until;
    if (typed && at < until - 0.1) reels.splice(i + 1, 0, { ...q, at: r(at), t0: r(typed.enter + 0.02) }); else q.speed = r(Math.max(0, (q.stop - 0.04 - q.t0) / long));
  }
  const recAt = (t: number) => { let q = reels[0]; for (const x of reels) if (x.at <= t + 1e-6) q = x; return q.t0 + Math.max(0, t - q.at) * q.speed; };
  for (const m of marks) { const c = sessions[m.c], y: P.Track = [], ids = new Set(c.text.flatMap((x, i) => (x.includes(m.text) ? [i] : []))); for (let f = Math.round((m.at - 0.2) * FPS); f / FPS < m.until - 0.002; f++) { const row = frameAt(c, recAt(f / FPS)).r.findIndex((q) => ids.has(q)); if (row >= 0 && (!y.length || y[y.length - 1][1] !== row)) y.push([r(f / FPS - 0.5 / FPS), row]); } if (y.length) { y[0][0] = 0; m.y = y; for (const q of focus) if (Math.abs(q.to - m.until) < 0.02) q.row = y; } }
  const locks = marks.filter((m) => m.y.length > 1).map((m) => ({ from: r(m.at - 0.12), to: m.until, y: m.y }));
  terminal = { view: view as unknown as P.View, moves, push: 0.012, reels: reels.map(({ stop: _, ...q }) => q), cuts, marks: marks.map(({ text: _, c: __, ...m }) => m), locks, blur, focus, colors: T.colors ?? {}, on: T.on ?? {} };
}

// ---- the room ---------------------------------------------------------------------------------------------------------------------
const c = (n: number) => t3 + n * BEAT, R = film.room.lines;
type Act = { do: 'scroll'; to: number } | { do: 'click'; x: number; y: number; hover?: string; image: string; panel?: number } | { do: 'drag'; image: string; x: number; x1: number; y: number; h: number };
const shot = (name: string, where: string): { image: string; steps: Act[] } => { const f = `public/web/${name}.json`; if (!existsSync(f)) { bad(where, `there is no screen "${name}"`, `add "${name}" to shots.json and run: npm run shots -- ${name}`); report(); } return json(f); };
type Mark = { kind: 'strokes' | 'image'; file?: string; aspect: number; strokes?: P.Logo['strokes']; dot?: P.Logo['dot']; plan?: boolean };
const drawn: Mark | null = film.logo && existsSync('data/logo.json') ? json('data/logo.json') : null;
const logo: P.Logo = drawn ? { kind: drawn.kind, file: drawn.file, aspect: drawn.aspect, unit: 1, strokes: drawn.strokes ?? [], dot: drawn.dot ?? null, arcs: drawn.plan ? [(drawn.strokes ?? [])[0].d, (drawn.strokes ?? [])[1].d] : ARCS } : { kind: 'block', aspect: 0.5, unit: 1, strokes: [], dot: null, arcs: ARCS };
const pics = R.some((l) => l.do === 'pictures') ? (existsSync('public/pictures/pictures.json') ? (json('public/pictures/pictures.json') as { before: string[]; after: string[] }) : (bad('room', 'the before-and-after pictures are missing', 'add "pictures" to shots.json and run: npm run shots -- pictures'), report(), null)) : null;
const plan3 = floor(logo, R.filter((l) => l.do === 'screen').length, pics?.before.length ?? 0), slabAt = plan3.slab;
const steps: P.Step[] = [], screens: P.Screen[] = []; let pictures: P.Pictures | null = null, F = 0, n = 0;
// The stage: when one of the lines is a scene of its own, every line gets a spot on the floor. The way leads from one to the
// next, turns a little each time, and ends where the logo will be. The block goes along.
const staged = R.some((l) => l.do in SCENES || l.do === 'timeline'), spots: P.Spot[] = [], bricks: P.Brick[] = [], fx: (Fx & { spot: P.Spot })[] = [], places: { screens: P.Spot[]; pictures: P.Spot[] } = { screens: [], pictures: [] }, BLOCK: Omit<P.Body, 'x' | 'z' | 'yaw'> = { y: 0, w: 0.56, h: 1.12, d: 0.12 }; let start: P.Body = { x: 0, z: 0, yaw: 0, ...BLOCK }; const goes: P.Walk[] = []; let sun = 26;
const chain_ = (i: number) => { let a = i; while (a > 0 && R[a].do === 'timeline' && R[a - 1].do === 'timeline') a--; let z = i; while (R[z + 1]?.do === 'timeline' && R[z].do === 'timeline') z++; return { a, z, list: R.slice(a, z + 1).flatMap((l) => l.items ?? []), before: R.slice(a, i).reduce((k, l) => k + (l.items?.length ?? 0), 0) }; };
if (staged) { // the scenes stand on part of a ring and look at its middle, where the block goes in the end
  const size = R.map((l, i): [number, number] => { if (l.do === 'timeline') return [2.4, station(chain_(i).list, false).x(Math.max(0, chain_(i).list.length - 1)) + 2.6]; const w = l.do in SCENES ? SCENES[l.do].wide(l) : l.do === 'pictures' ? 7 : 5; return typeof w === 'number' ? [w / 2, w / 2] : w; }), first = (i: number) => chain_(i).a === i, L = R.reduce((a, _, i) => a + (first(i) ? size[i][0] + size[i][1] + 0.9 : 0), 0), A = (Math.min(205, 38 * R.filter((_, i) => first(i)).length) * Math.PI) / 180, D = Math.max(15, L / A + 3); let run = 0;
  R.forEach((_, i) => { if (!first(i)) { spots.push(spots[i - 1]); return; } const w = size[i][0] + size[i][1] + 0.9, a = A * ((run + w / 2) / L - 0.5), p = { x: slabAt.x + D * Math.sin(a), z: slabAt.z - D * Math.cos(a), yaw: -a }; run += w; spots.push({ ...local(p, (size[i][0] - size[i][1]) / 2, 0), yaw: r(-a) }); });
}
const recap = staged && new Set(spots).size > 1;
const hash = (b: Buffer) => createHash('sha256').update(b).digest('hex').slice(0, 10);
/** A picture of the person's own, made ready for the film. */
const photo = (file: string, where: string) => {
  if (!existsSync(file)) { bad(where, `there is no picture "${file}"`, `put the file into this folder and write its path, or fetch a free one: npm run photo -- "what it shows"`); return null; } const image = `photos/${hash(readFileSync(file))}.jpg`, to = `public/${image}`; mkdirSync('public/photos', { recursive: true });
  try { if (!existsSync(to)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-frames:v', '1', '-vf', "scale='min(2400,iw)':'min(2400,ih)':force_original_aspect_ratio=decrease,format=rgba,split[a][b];[a]lutrgb=r=255:g=255:b=255:a=255[w];[w][b]overlay=format=auto", '-pix_fmt', 'yuvj420p', '-q:v', '2', to], { stdio: 'ignore' }); const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', to]).toString().trim().split(',').map(Number); if (Math.max(w, h) < 700) hint(where, `the picture "${file}" is only ${w} x ${h} pixels and will look soft; 1600 or more is good`); return { image, w, h }; } catch { bad(where, `"${file}" is not a picture that can be read`, 'use a JPG, PNG or WebP file'); return null; }
};
const marks = (): Record<string, { image: string; aspect: number }> => (existsSync('data/marks.json') ? json('data/marks.json') : {});
/** A symbol, cut free by tools/logo.mjs. */
const mark = (file: string | undefined, where: string) => {
  const f = file ?? film.logo, m = f ? marks()[f] : null; if (m) return m;
  bad(where, f ? `there is no symbol "${f}"` : '"symbol" needs the picture of a symbol', 'a file in this folder, SVG or PNG: "image": "photos/symbol.svg". npm run things finds the real symbol of nearly everything. Without a symbol take another scene, for example "wave"'); return null;
};
/** A page photographed by npm run things, with its words. */
const page = (file: string | undefined, where: string): Web | null => {
  const about = file?.replace(/\.jpg$/, '.json') ?? ''; if (!file || !existsSync(file)) { bad(where, file ? `there is no page "${file}"` : '"page" needs a photographed page', 'a page that npm run things has photographed: "image": "photos/page-blog-google.jpg". An ordinary picture belongs into "photos"'); return null; } if (about === file || !existsSync(about)) { bad(where, `"${file}" is a picture and no page of the web`, 'show it with "do": "photos", or take a page that npm run things has photographed'); return null; }
  const d: { url: string; head?: string; words: Web['words'] } = json(about), image = `photos/${hash(readFileSync(file))}.jpg`; mkdirSync('public/photos', { recursive: true }); if (!existsSync(`public/${image}`)) copyFileSync(file, `public/${image}`); return { image, host: new URL(d.url).hostname.replace(/^www\./, ''), head: d.head ?? '', words: d.words };
};
/** The small symbol beside an answer: the one of the film, when it is not a long word. */
const badge = () => { const m = Object.values(marks()).find((x) => x.aspect > 0.55 && x.aspect < 1.75); return m?.image ?? (logo.kind === 'image' && logo.aspect > 0.55 && logo.aspect < 1.75 ? logo.file : undefined); };
/** The block goes to a scene, a touch ahead of the camera and on the same curve, so it stays in the picture all the way; at the very beginning it is there already, as large as always. */
const travel = (i: number, to: Partial<P.Body>, len = 1.3) => { if (!i) { start = { ...start, ...to, ...BLOCK, y: 0 }; goes.push({ at: r(c(0.35)), len: 0.9, to }); } else goes.push({ at: r(c(F + 0.1) - 0.05), len, to }); };
/** Words standing on a picture: one line, as large as its width allows. */
const standing = (l: Line, s: Said | null, t: number, from: number, max: number) => {
  const f = row(l), size = Math.min(max, f.size);
  const w = time(f.lines, s?.words ?? [], Math.max(t, from), onPaper, l.sync).lines[0]; let k = 0; for (const x of w) x.at = r(Math.max(x.at, from + 0.18 * k++)); return { line: w, size: r(size) };
};
/** The end card falls on the first beat of a bar; the camera keeps closing in on the last screen until it lifts off for it. */
/** A film that begins on the stage has music with an arc: calm, then the beat with the second scene, then everything. Bars are counted from that beat. */
const starts: number[] = []; let drop: number | null = null, lead = 0;
const barAfter = (f: number) => lead + 4 * Math.ceil((f + (recap ? 8 : 6) - 0.01 - lead) / 4), toCrane = recap ? 8.3 : 6.3;
/** The light comes from the side on which it is already nearly. */
const lit = (to: Partial<P.Pose>, v: { sun?: number; high?: number }, by: number) => { sun = by + (v.sun ?? 26); return { ...to, sun: r(sun - (to.head ?? 0)), high: v.high ?? 34 }; }, near = (want: number) => want + 360 * Math.round((sun - want) / 360);
let road: Extract<P.Brick, { do: 'timeline' }> | null = null;
/** Between two moves of a scene the camera does not wait, it glides on slowly: a picture that stands still looks broken. */
const flow = (first: number) => { for (let k = steps.length - 2; k >= first; k--) { const a = steps[k], t = a.at + Math.max(a.len * 0.5, a.len - 0.4), gap = steps[k + 1].at - t, by = Math.min(8, gap * 1.7); if (gap > 0.8) steps.splice(k + 1, 0, { at: r(t), len: r(gap + 0.35), to: { dist: r((a.to.dist as number) * (1 - by / 100)), head: r((a.to.head as number) + by), sun: r((a.to.sun as number) - by) }, ease: 'smooth' }); } };
const LINGER = 0.25; // seconds for which the things of a scene still stand when the camera has set off, so that it never looks at a bare floor
const CLOSE: [number, number, number][] = [[4.35, 0.06, 1.5], [4.2, 0, 1.52], [4.05, 0, 1.54], [4.05, 0, 1.54]];
R.forEach((l, i) => {
  const where = `room line ${i + 1}`, from = F + (i ? 0.1 : 0), end = i === R.length - 1, s = speak(`room-${i + 1}`, l, i ? c(from + 0.7) : Math.max(t3 - 0.9, 0.35)), voiced = (quiet - t3) / BEAT - from;
  const V = s?.at ?? c(from + 0.7), up1 = r(c(from + (i ? 0.3 : 0.5))); starts.push(r(c(F))); if (drop === null && staged && !film.hook && !film.terminal && c(F) - t3 >= 4.5) { drop = r(c(F)); lead = F % 4; }
  if (l.do === 'timeline') { // several lines go on along the same way
    const own = steps.length, g = chain_(i), here = l.items ?? [], st = station(g.list, g.list.some((x) => x.image)), new_ = g.a === i, ats = named(s, here, new_ ? up1 + 0.75 : c(from) + 0.5, 0.55).map((t, k) => (new_ && !k && t > up1 + 1.35 ? r(up1 + 0.75) : t)), b = put(l, s, V, { act: 'room', where, max: 112, width: 1600, height: 230, lines: 2, y: 84, from: c(from + 0.9) }), f = frame(4.5, st.h + 0.1, b, { least: 4.9, under: 0.42, foot: 0.9 }), D = f.dist, look2 = (k: number, more = {}) => ({ ...f, turn: -19, x: st.x(k) + 0.45, z: -0.3, down: 11, area: 7, ...more }), all = here.flatMap((x, k) => { const p = x.image ? photo(x.image, `${where}, item ${k + 1}`) : null; return [{ name: x.name, text: x.text, date: x.date, ...(p ? { image: p.image } : {}), x: st.x(g.before + k), at: r(ats[k] - 0.28) }]; });
    if (!here.length) { bad(where, '"timeline" needs "items"', 'one for each station: "items": [ { "date": "March 2023", "name": "Claude", "text": "The first one" }, ... ]'); return; }
    const by = near((spots[i].yaw * 180) / Math.PI + 26) - 26; if (new_) { travel(i, at_(spots[i], { x: -1.9, z: 0.36, yaw: 0.25, y: 0, w: 0.26, h: 0.56, d: 0.09 })); steps.push({ at: r(c(from)), len: i ? 1.25 : 1.5, to: lit({ ...view(spots[i], look2(0, { x: st.x(0) - 0.5, turn: -27, dist: D * 1.1 })) }, {}, by), ease: i ? 'swoop' : 'open' }); road = { do: 'timeline', spot: spots[i], up: up1, out: 0, items: [], w: st.w, h: st.h, line: [r(ats[0] - 0.95), 0] }; bricks.push(road); }
    here.forEach((_, k) => { const n0 = g.before + k, t = ats[k]; goes.push({ at: r(t - 0.8), len: 0.95, to: at_(spots[i], { x: st.stop(n0), z: 0.36 }), ease: 'glide' }); steps.push({ at: r(t - 0.85), len: 1.25, to: lit(view(spots[i], look2(n0)), {}, by) }); fx.push({ t: t - 0.75, k: 'slide', at: [st.x(n0), 0.2, 0.3], len: 0.8, spot: spots[i] }, { t: t - 0.28, k: 'rise', at: [st.x(n0), 0.6, -0.7], g: -1, spot: spots[i] }); }); (road as typeof road & object)!.items.push(...all);
    const shut = i === g.z, whole = shut && g.list.length > 3, z = Math.max(quiet, last(b) + 0.7, ats[ats.length - 1] + 1.3), long = Math.max(4, Math.ceil(((whole ? z + 3 : z + 0.35) - t3) / BEAT - from - 0.25)), out = r(c(from + long + (end ? 0.3 : 0.1)));
    if (whole) { const W = st.x(g.list.length - 1) + 3.1, { dist, y } = frame(W, st.h + 0.3, b, { least: 9, wide: 0.86, foot: b ? 0.86 : 0.8, under: 0.4 }); steps.push({ at: r(z - 0.1), len: 1.9, to: lit(view(spots[i], { dist, turn: -13, x: st.x(g.list.length - 1) / 2 + 0.3, y, z: 0, down: 15, area: W * 0.62 }), {}, by), ease: 'smooth' }, { at: r(z + 1.4), len: r(c(end ? barAfter(F + long) - toCrane + 1.5 : from + long + 0.5) - z - 1.4), to: lit(view(spots[i], { dist: dist * 0.94, turn: -6, x: st.x(g.list.length - 1) / 2 + 0.3, y, z: 0, down: 13, area: W * 0.62 }), {}, by), ease: 'smooth' }); }
    else { const n0 = g.before + here.length - 1, at = ats[ats.length - 1] + 0.1; steps.push({ at: r(at), len: r(Math.max(0.8, c(end ? barAfter(F + long) - toCrane + 1.5 : from + long + 0.5) - at)), to: lit(view(spots[i], look2(n0, { dist: D * 0.93, turn: -13, x: st.x(n0) + 0.6 })), {}, by), ease: 'smooth' }); }
    flow(own); leave(b, out - 0.15); if (road) { road.out = r(out + (end ? 0 : LINGER)); road.line[1] = r(Math.max(ats[ats.length - 1] + 0.2, road.line[0] + 0.5)); } F += long; return;
  }
  if (l.do in SCENES) {
    const words_: P.Block[] = [], p = SCENES[l.do].plan({ l, path: `room.${i + 1}`, where, spot: spots[i], go: c(from), up: up1, beat: BEAT, said: s, onPaper: readable(accent, '#fdfcfa', 3), photo, name: film.name, mark, page, badge, put: (o) => { const b = put(l, s, V, { act: 'room', where, max: 124, width: 1600, height: 250, lines: 2, ...o, from: c(from + 0.9) }); if (b) words_.push(b); return b; } }), deg = (spots[i].yaw * 180) / Math.PI, first = p.first.sun ?? 26, by = near(deg + first) - first, long = Math.max(5, Math.ceil(Math.max(voiced + 1.25, (p.need - t3) / BEAT - from) - 0.25)), out = r(c(from + long + (end ? 0.3 : 0.1))), until = c(end ? barAfter(F + long) - toCrane + 1.5 : from + long + 0.5), to = (v: typeof p.first) => lit(view(spots[i], v), v, by), arrive = i ? 1.3 : 1.5;
    const own = steps.length; travel(i, at_(spots[i], p.block)); steps.push({ at: r(c(from)), len: arrive, to: to(p.first), ease: i ? 'swoop' : 'open' }); let t = c(from) + arrive * 0.62; for (const [at, len, v, ease] of p.moves ?? []) { steps.push({ at: r(at), len: r(len), to: to(v), ease }); t = at + len * 0.8; } steps.push({ at: r(t), len: r(Math.max(0.6, until - t)), to: to(p.rest), ease: 'smooth' }); flow(own);
    for (const [at, len, v, ease] of p.walk ?? []) goes.push({ at: r(at), len: r(len), to: at_(spots[i], v), ease }); fx.push(...p.fx.map((x) => ({ ...x, spot: spots[i] }))); bricks.push({ ...p.brick, spot: spots[i], up: up1, out: r(out + (end ? 0 : LINGER)) } as P.Brick); for (const b of words_) leave(b, out - 0.15); if (l.note) note('room', l.note, l.do === 'crowd' && words_[0] ? words_[0].y + words_[0].lines.length * words_[0].size * LINE + 26 : 1000, c(from + 2.2), out - 0.1); F += long; return;
  }
  if (staged) { sun = near((spots[i].yaw * 180) / Math.PI + 26); travel(i, at_(spots[i], { x: l.do === 'pictures' ? 3.5 : 2.25, z: 0.5, yaw: -0.35, y: 0, w: 0.3, h: 0.62, d: 0.075 })); }
  if (l.do === 'pictures' && pics) {
    const m = pics.before.length, set = staged ? Array.from({ length: m }, (_, k) => { const x = (k - (m - 1) / 2) * 1.5; return { ...local(spots[i], x, x * x * 0.03), yaw: spots[i].yaw - x * 0.05 }; }) : plan3.pictures, a = set[Math.ceil(m / 2) - 1], b = set[Math.min(m - 1, Math.ceil(m / 2))], mid = { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, yaw: (a.yaw + b.yaw) / 2 }, long = Math.max(5, Math.ceil(Math.max(voiced + 1.25, 2.7 + (m * 0.1282) / BEAT) - 0.25)), out = c(from + long);
    steps.push({ at: r(c(from)), len: 1.4, to: { ...facing(mid, 5.3, -7, 0, 0.78, 2), fov: 34 } }, { at: r(c(from + 2)), len: r(c(end ? barAfter(F + long) - toCrane - 0.3 : from + long + 0.607) - c(from + 2)), to: facing(mid, 4.7, 5, 0.1, 0.78, 2), ease: 'smooth' });
    const w = standing(l, s, c(from + 1.3), c(from + 1.2), 0.29); pictures = { ...pics, up: r(c(from + 1.05)), down: r(out), again: 0, turn: r(c(from + 2.7)), out: r(out), ...w }; if (staged) places.pictures = set; note('room', l.note, 958, c(from + 2.5), out - 0.05); F += long; return;
  }
  if (!shot(l.screen as string, where).steps.length) { // the same page twice, and nothing happens on it: nobody needs to see that
    const same = R.slice(0, i).findIndex((q) => q.do === 'screen' && !shot(q.screen as string, where).steps.length && readFileSync(`public/web/${q.screen}.jpg`).equals(readFileSync(`public/web/${l.screen}.jpg`)));
    if (same >= 0) bad(where, `"${l.screen}" is exactly the same picture as in line ${same + 1}, so the viewer sees nothing new`, `show something else: another page in "open" of "${l.screen}" in shots.json, or something that happens there ("steps" with a click or a scroll), then npm run shots -- ${l.screen}. Or take this line out`, [`room.${i + 1}`]);
  }
  const d = shot(l.screen as string, where), k = n++, stand = staged ? spots[i] : plan3.screens[k], up = c(from + (i ? 0.3 : 0.5)), changes: P.Change[] = [], pointer: P.Tap[] = []; let scroll: P.Screen['scroll'] = null, q = 0, need = 0, wasDo = '';
  const clicks = d.steps.filter((x) => x.do === 'click').length; let clicked = 0;
  for (const a of d.steps) {
    const least = { scroll: 2.2, drag: 2.65, click: 3.7 }[a.do]; q = wasDo ? q + { scroll: 4.6, drag: 1.4, click: 2.4 }[wasDo as 'scroll'] : least; let t = c(from + q); wasDo = a.do;
    if (a.do === 'scroll') { scroll = { at: r(t), len: 1.9, to: a.to }; need = q + 2.9; continue; }
    if (a.do === 'click') { if (++clicked === clicks && l.on && s) { t = Math.max(c(from + 2.6), wordAt(s, l, where)); q = (t - t3) / BEAT - from; } }
    if (!pointer.length) pointer.push({ t: r(Math.max(c(from + 1.1), t - 1.7 * BEAT)), x: r(Math.min(0.9, a.x + 0.12)), y: 1.12 });
    if (a.do === 'drag') { changes.push({ t: r(t), how: 'drag', image: a.image, x: a.x, x1: 1, y: a.y, h: a.h, len: 0.48 }); pointer.push({ t: r(t), x: a.x, y: a.y, down: true }, { t: r(t + 0.48), x: Math.min(0.985, a.x1), y: a.y, held: true }); need = q + 0.65; }
    else {
      pointer.push({ t: r(t - 0.3), x: a.x, y: a.y }, { t: r(t), x: a.x, y: a.y, down: true }); need = q + 2.1; if (a.hover) changes.push({ t: r(t - 0.36), how: 'cut', image: a.hover, x: 0, x1: 0, y: 0, h: 0, len: 0 });
      changes.push(a.panel ? { t: r(t + 0.05), how: 'panel', image: a.image, x: a.panel, x1: 1, y: 0, h: 1, len: 0.5 } : { t: r(t + 0.07), how: 'cut', image: a.image, x: 0, x1: 0, y: 0, h: 0, len: 0 });
    }
  }
  if (pointer.length) { const z = pointer[pointer.length - 1]; if (!z.held) pointer.push({ t: r(z.t + 1.3 * BEAT), x: r(Math.min(0.95, z.x + 0.03)), y: r(Math.min(1, z.y + 0.08)) }); pointer.push({ t: r(z.t + 2.7 * BEAT), x: r(Math.min(1, z.x + 0.06)), y: 1.25 }); }
  const long = Math.max(5, Math.ceil(Math.max(voiced + 1.25, need) - 0.25)), [dist, x, y] = end ? [3.95, 0, 1.56] : CLOSE[Math.min(3, k)], len = i ? (k === 1 ? 1.15 : 1.1) : 1.5, until = c(end ? barAfter(F + long) - toCrane + 1.5 : from + long + 0.5);
  steps.push({ at: r(c(from)), len, to: { ...facing(stand, 5.5, 9, 0, 1.24), fov: 30, lens: 0.05, area: 6, ...(staged ? { sun: r(sun - (stand.yaw * 180) / Math.PI - 9), high: 34 } : {}) }, ease: i ? 'swoop' : 'open' }, { at: r(c(from) + len * 0.62), len: r(until - c(from) - len * 0.62), to: { ...facing(stand, dist, 1.5, x, y), ...(staged ? { sun: r(sun - (stand.yaw * 180) / Math.PI - 1.5) } : {}) }, ease: 'smooth' }); if (staged) places.screens.push(spots[i]);
  screens.push({ image: d.image, up: r(up), out: r(c(from + long + (end ? 0.3 : 0.1))), changes, pointer, scroll, ...standing(l, s, c(from + 1.9), i ? c(from + 0.6) : c(1.9), 0.225) }); F += long;
});
report();

// ---- up and out: the plan of the room is inked in and becomes the mark; name, last sentence, address ---------------------------------
const card = barAfter(F), crane = card - toCrane, again = recap ? { at: r(c(crane + 0.7)), back: r(c(crane + 5)), leave: r(c(crane - 0.1)) } : null, late = recap ? 2 : 0, [nameLine, tag] = film.end.lines; if (screens.length && R[R.length - 1].do === 'screen') screens[screens.length - 1].out = r(c(crane + 0.3)); if (staged) goes.push({ at: r(c(crane - 0.1)), len: 1.9, to: { x: slabAt.x, z: slabAt.z, yaw: 0.35, ...BLOCK, ...(recap ? { w: 2.4, h: 4.8, d: 0.52 } : {}) } }); if (pictures && staged) (pictures as P.Pictures).again = again?.at ?? 1e9; else if (pictures) { const p = pictures as P.Pictures; p.again = r(c(crane + 0.7)); if (R[R.length - 1].do === 'pictures') { p.out = r(c(crane + 0.3)); p.down = r(c(crane - 0.4)); } }
const stays = staged && (R[R.length - 1].do in SCENES || R[R.length - 1].do === 'timeline'); if (stays) bricks[bricks.length - 1].out = again?.back ?? r(c(crane) + 0.1); // the last scene stays where it is while the camera rises, and the others come up around it
const ink = (() => { // the mark's box on the floor
  if (logo.kind === 'block') return { x: slabAt.x, z: slabAt.z, w: 6, h: 12 };
  if (logo.kind !== 'strokes') { const h = Math.min(16.5, (380 * 0.0569) / logo.aspect); return { x: 0, z: 0.38, w: h * logo.aspect, h }; }
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const box = (x: number, z: number, m: number) => { x0 = Math.min(x0, x - m); x1 = Math.max(x1, x + m); z0 = Math.min(z0, z - m); z1 = Math.max(z1, z + m); }; for (const s of logo.strokes) for (const p of trail(s.d, 60)) box(p.x, p.z, (s.width / 2) * 0.77); if (logo.dot) { const p = toWorld(logo.dot[0], logo.dot[1]); box(p.x, p.z, logo.dot[2] * 0.77); }
  return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, h: z1 - z0 };
})();
const alone = logo.kind === 'image' && logo.aspect >= 2.6; if (alone) { ink.h = Math.min(16.5, (1100 * 0.0569) / logo.aspect); ink.w = ink.h * logo.aspect; hint('logo', 'it is wide enough to hold the name, so the name is not written next to it'); }
const title = shown(nameLine).trim() || film.name, em1 = lineEm(title.split(/\s+/), face.strong, -0.045 + face.track) * 218, mw = ink.w / 0.0569, all = alone ? mw : mw + 56 + em1, k0 = Math.min(1, 1500 / all), PXU = 0.0569 / k0, left = 960 - (all * k0) / 2, markX = alone ? 960 : left + (mw * k0) / 2, dist = (1080 * PXU) / 2 / Math.tan(Math.PI / 12);
const cname = speak('end-1', nameLine, c(card)), ctag = speak('end-2', tag, Math.max(c(card + 3.5), quiet + 0.5)), size1 = Math.round(218 * k0 * 10) / 10;
if (!alone) blocks.push({ act: 'end', x: r(left + (mw + 56) * k0), y: r(416 - (BASE - face.cap / 2 + 0.0296) * size1), size: size1, weight: face.strong, tracking: r(-0.045 + face.track), color: INK, lines: [title.split(/\s+/).map((w, i) => ({ w, at: r((cname?.at ?? c(card)) + 0.05 + i * 0.12) }))] });
const tf = fit(tag.show ?? shown(tag) ?? '', { max: 104, width: 1560, height: 200, lines: 2 }), tb: P.Block = { act: 'end', x: 160, y: tf.lines.length > 1 ? 588 : 604 + (104 - tf.size) * 0.5, size: tf.size, color: INK, width: 1600, align: 'center', lines: time(tf.lines, ctag?.words ?? [], ctag?.at ?? c(card + 3.5), onPaper, tag.sync).lines }; blocks.push(tb);
const urlAt = Math.max(c(card + 6.6), quiet + 0.25), us = Math.min(44, 1500 / lineEm([film.url], face.light, -0.012 + face.track)), end = Math.max(c(card + 15), urlAt + 4.3); blocks.push({ act: 'end', x: 160, y: 826, size: Math.floor(us), weight: face.light, tracking: r(-0.012 + face.track), color: GREY, width: 1600, align: 'center', lines: [[{ w: film.url, at: r(urlAt) }]] });
const small = (line: string, y: number, max: number) => { const size = Math.min(max, 1500 / lineEm([line], face.light, -0.008 + face.track)); blocks.push({ act: 'end', x: 160, y, size: Math.floor(size), weight: face.light, tracking: r(-0.008 + face.track), color: GREY, width: 1600, align: 'center', lines: [[{ w: line, at: r(urlAt + 0.5) }]] }); };
if (film.not_by) small(`An independent film. Not made by ${film.not_by}.`, 968, 28);
const inFilm = JSON.stringify(film.room), owed = [...new Set([...taken().pictures, ...taken().more].filter((x) => x.thanks && inFilm.includes(`"${x.file}"`)).map((x) => x.thanks as string))]; if (owed.length) small(`Pictures: ${owed.slice(0, 3).join(', ')}${owed.length > 3 ? ' and others' : ''}`, film.not_by ? 1010 : 972, 24); // whoever asks to be named is named in the film itself
const hung = new Map<string, number[]>(); film.room.lines.forEach((l, i) => { if (l.do !== 'symbol') for (const x of new Set([l.image, ...(l.items ?? []).map((q) => q.image)])) if (x) hung.set(x, [...(hung.get(x) ?? []), i + 1]); }); for (const [x, at] of hung) if (at.length > 1) hint('pictures', `${x} is shown in room lines ${at.join(' and ')}. A picture is strong only once: take another one there, or leave "image" out`);
const want = asked(); if (want && want < 200 && Math.abs(end - want) > Math.max(6, want * 0.25)) hint('the length', `the wish asks for about ${want} seconds, and the film has ${Math.round(end)}. ${end > want ? `${want < 30 ? 'The shortest film takes about 30. ' : ''}Shorten sentences, or take the weakest scene out` : 'Add a scene'}`);
const frames = Math.round(end * FPS), push = { at: r(c(card - 0.4)), len: r(frames / FPS - 1.4 - c(card - 0.4)), by: 1.04 };
if (recap) { // the whole story once more, as a small world around the block
  const x0 = Math.min(slabAt.x, ...spots.map((p) => p.x)) - 5, x1 = Math.max(slabAt.x, ...spots.map((p) => p.x)) + 5, z0 = Math.min(...spots.map((p) => p.z)) - 4, z1 = Math.max(slabAt.z, ...spots.map((p) => p.z)) + 4, v = above(x1 - x0, z1 - z0, 1.5, null, 41, { foot: 0.93 });
  steps.push({ at: r(c(crane)), len: 2.5, to: lit({ ...v, x: r((x0 + x1) / 2), z: r((z0 + z1) / 2), head: 7, fov: 30, lens: 0.3, area: r(Math.max(x1 - x0, z1 - z0) * 0.62) }, { sun: 28.65, high: 36 }, near(28.65) - 28.65), ease: 'crane' }, { at: r(c(crane + 4.3)), len: 1.95, to: { x: r(ink.x + (960 - markX) * PXU), y: 0, z: r(ink.z + (540 - 416) * PXU), dist: r(dist * push.by), head: 0, down: 89.9, lens: 0, area: 13, sun: r(near(28.65)) }, ease: 'swoop' }, { at: push.at, len: push.len, to: { dist: r(dist) }, ease: 'push' });
  for (const [i, p] of spots.entries()) if (spots.indexOf(p) === i && !(stays && p === spots[spots.length - 1])) fx.push({ t: r(again!.at + 0.07 * (spots.length - 1 - i)), k: 'rise', at: [0, 0.5, 0], spot: p, g: 1 }); fx.push({ t: again!.back, k: 'sink', at: [0, 0, 0], spot: { x: slabAt.x, z: slabAt.z, yaw: 0 } });
} else steps.push({ at: r(c(crane)), len: 2.15, to: { x: logo.kind === 'block' ? 0 : r(ink.x), y: 0, z: logo.kind === 'block' ? 0.38 : r(ink.z), dist: 50, head: 0, down: 89.9, lens: 0, area: 13, ...(staged ? { sun: r(near(28.65)), high: 36 } : {}) }, ease: 'crane' }, { at: r(c(crane + 4.5)), len: 1.15, to: { x: r(ink.x + (960 - markX) * PXU), z: r(ink.z + (540 - 416) * PXU), dist: r(dist * push.by) } }, { at: push.at, len: push.len, to: { dist: r(dist) }, ease: 'push' });
const room: P.Room = {
  ...(staged ? { stage: { bricks, ...places, block: { from: start, moves: goes }, again } } : {}), logo, camera: { from: staged ? { x: r(start.x + Math.sin(start.yaw) * 0.06), y: 0.62, z: r(start.z + Math.cos(start.yaw) * 0.06), dist: 0.42, head: r((start.yaw * 180) / Math.PI), down: 0, fov: 30, lens: 0, area: 6, sun: steps[0].to.sun! + steps[0].to.head! - r((start.yaw * 180) / Math.PI), high: steps[0].to.high } : { x: slabAt.x + Math.sin(0.35) * 0.06, y: 0.62, z: slabAt.z + Math.cos(0.35) * 0.06, dist: 0.42, head: 20, down: 0, fov: 30, lens: 0, area: 6 }, steps }, screens, pictures, sink: r(c(crane + late + (logo.kind === 'block' ? 3.8 : logo.kind === 'image' ? 3.2 : 5))),
  ink: { at: logo.kind === 'strokes' ? logo.strokes.map((_, i) => r(c(crane + late + 2.9 + i * Math.min(0.6, 1.4 / logo.strokes.length)))) : [r(c(crane + late + 3.3))], len: 1.35, dot: r(c(crane + late + (logo.kind === 'block' ? 3.8 : 5.05))) }, mark: { x: r(ink.x), z: r(ink.z), size: r(ink.h) }, push,
};
report();

// ---- are any words cut off, or on top of each other? and which moments are worth a look? ------------------------------------------------
const seen = blocks.map((b) => {
  const wide = b.lines.map((l) => lineEm(l.map((w) => w.w), b.weight ?? face.weight, b.tracking ?? -0.035 + face.track) * b.size), w = Math.max(...wide), x0 = b.align === 'center' ? b.x + ((b.width as number) - w) / 2 : b.x, scene = { hook: t2, terminal: t3, room: c(card), end }[b.act];
  return { b, text: b.lines.flat().map((x) => x.w).join(' '), box: [x0, b.y + 0.08 * b.size, x0 + w, b.y + (b.lines.length - 1) * b.size * LINE + 0.98 * b.size], from: first(b, 0) - 0.17, full: last(b) + 0.5, gone: Math.min(scene, (b.out ?? 1e9) + 0.3 + 0.025 * words(b).length) };
});
seen.forEach((p, i) => {
  const [x0, y0, x1, y1] = p.box; if (x0 < 60 || x1 > 1862 || y0 < 36 || y1 > 1046) bad(`the words "${p.text}"`, `would reach outside the picture (${Math.round(x0)} to ${Math.round(x1)} across, ${Math.round(y0)} to ${Math.round(y1)} down)`, 'use fewer or shorter words, or remove "size"');
  for (const q of seen.slice(i + 1)) if (Math.min(p.gone, q.gone) - Math.max(p.from, q.from) > 0.12 && Math.min(x1, q.box[2]) - Math.max(x0, q.box[0]) > 4 && Math.min(y1, q.box[3]) - Math.max(y0, q.box[1]) > 4) bad(`the words "${p.text}" and "${q.text}"`, `would stand on top of each other at second ${Math.max(p.from, q.from).toFixed(1)}`, 'give the second line "wait": 0.5, or shorten the first');
});
const moments: { t: number; name: string; words?: { box: number[]; color: string; text: string }[] }[] = [], look1 = (t: number, name: string) => moments.push({ t, name });
for (const p of seen) if (p.b.weight !== face.light) look1(Math.min(p.full, (p.b.out ?? 1e9) - 0.01, p.gone - 0.02), `${p.b.act}: ${p.text}`);
if (hook) { const h = hook as P.Hook; look1(0.05, 'the first frame'); look1(h.rise + 2.3, 'hook: the pages stand'); if (h.strike !== null) look1(h.strike + 0.6, 'hook: struck through'); look1(h.tip + 1.7, 'hook: they fall'); look1(h.tip + 3.1, 'hook: one is left'); }
if (!hook) look1(0.01, 'the first frame'); if (terminal) { const T = terminal as P.Terminal; if (hook) look1(t2 - 1 / FPS, 'into the block'); look1(t2 + 0.7, 'terminal: the cursor'); for (const m of T.marks) look1(m.at + 0.75, 'terminal: highlighted'); look1(t3 - 0.45, 'out of the cursor'); } if (hook || terminal) look1(t3 - 1 / FPS, 'into the room');
screens.forEach((x, i) => { look1(x.up + 1.5, `room: screen ${i + 1}`); x.changes.filter((y) => y.len || !y.image.endsWith('h.jpg')).forEach((y) => look1(y.t + 0.7, `room: screen ${i + 1}, after the ${y.how === 'drag' ? 'drag' : 'click'}`)); if (x.scroll) look1(x.scroll.at + 1.4, `room: screen ${i + 1}, scrolled`); });
for (const b of bricks) { const out = Math.min(b.out, c(crane)), t = b.do === 'gate' ? b.open + 1.6 : b.do === 'order' || b.do === 'crowd' || b.do === 'wave' ? b.at + 1.9 : b.do === 'maze' ? b.fall + 1.2 : b.do === 'grow' ? b.splits[8] + 0.7 : b.do === 'symbol' ? b.at + 1.7 : b.do === 'page' && b.marks.length ? b.marks[b.marks.length - 1].at + b.marks[b.marks.length - 1].len + 0.4 : null; look1(b.up + 1.3, `room: ${b.do}`); if (t) look1(Math.min(t, out - 0.1), `room: ${b.do}, after`); else look1(out - 0.25, `room: ${b.do}, at the end`); if (b.do === 'timeline') b.items.forEach((x, k) => look1(Math.max(x.at + 0.35, Math.min(x.at + 1.2, (b.items[k + 1]?.at ?? 1e9) - 0.6)), `room: ${x.name ?? x.date ?? 'station'}`)); }
if (pictures) { const q = pictures as P.Pictures; look1(q.up + 1.1, 'room: the pictures before'); look1(q.turn + 1.9, 'room: the pictures after'); }
look1(c(card) - 1.7, 'the plan of the room'); look1(c(card) - 0.4, 'the mark'); look1(end - 0.05, 'the last frame');
for (const m of moments) { m.t = r(Math.min(end - 0.05, Math.max(0, m.t))); const w = seen.filter((p) => m.t > p.full - 0.25 && m.t < (p.b.out ?? 1e9) && m.t < p.gone).map((p) => ({ box: p.box.map(Math.round), color: p.b.color, text: p.text })); if (w.length) m.words = w; }
moments.sort((a, b) => a.t - b.t); report();
const plan: P.Plan = { name: film.name, fps: FPS, frames, beat: BEAT, t2: r(t2), t3: r(t3), card: r(c(card)), end: r(end), music, look, blocks, hook, terminal, room, voice: phrases, estimated: missing.length > 0 };
mkdirSync('data', { recursive: true }); writeFileSync('data/plan.json', JSON.stringify(plan)); writeFileSync('data/cues.json', JSON.stringify({ ...cues(plan, sessions, sweeps, checks, fx), track: tracks[music], mix: film.mix ?? {}, ...(drop === null ? {} : { drop, lift: starts.filter((t) => t - (drop as number) > 7.9 * BEAT && c(card) - t > 15 * BEAT).sort((a, b) => Math.abs(a - t3 - 0.6 * (c(card) - t3)) - Math.abs(b - t3 - 0.6 * (c(card) - t3)))[0] ?? null }) })); writeFileSync('data/words.json', JSON.stringify(seen.map((p) => ({ text: p.text, box: p.box.map(Math.round), from: r(p.from), to: r(p.gone) })))); writeFileSync('data/look.json', JSON.stringify(moments.filter((m, i) => !i || m.t - moments[i - 1].t > 0.04 || m.name.startsWith('the '))));

// ---- what was decided ------------------------------------------------------------------------------------------------------------
const clock = (t: number) => t.toFixed(2).padStart(6); console.log(`\n${film.name}: ${(frames / FPS).toFixed(1)} seconds${missing.length ? '  (voice still estimated: these times will move a little when it is recorded)' : ''}\n`);
const rows = phrases.map((p) => { const [a, i] = p.id.split('-'), l = film[a as 'hook']?.lines[+i - 1] as Line; return `${clock(p.t)} - ${clock(p.t + p.to - p.on)}  ${a.padEnd(8)} ${i}  ${l.do.padEnd(9)} says "${l.say}"${l.show ? `  shows "${shown(l)}"` : ''}`; }); console.log(rows.join('\n')); console.log(`\nscenes: ${hook ? `hook 0.00, ` : ''}${terminal ? `terminal ${t2.toFixed(2)}, ` : ''}room ${t3.toFixed(2)}, end card ${c(card).toFixed(2)}, end ${end.toFixed(2)}`);
if (!want && end > 95) hint('length', `${end.toFixed(0)} seconds is long for a launch film; 45 to 80 is best. Cut the weakest line`); if (!want && end < 30) hint('length', `${end.toFixed(0)} seconds is short`); report(true); // whoever asked for a length has had the note above
