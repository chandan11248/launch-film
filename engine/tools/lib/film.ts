// film.json: what it may contain, and every mistake that can be found before a frame is drawn. A message always says
// where the mistake is and what to do about it.
import { existsSync, readFileSync } from 'node:fs';
// @ts-ignore
import { form, group } from './form.mjs';
// @ts-ignore
import { readJson } from './json.mjs';
// @ts-ignore
import { command, get } from './place.mjs';
// @ts-ignore
import { idea } from './idea.mjs';
// @ts-ignore
import { fits, long } from './kinds.mjs';
// @ts-ignore
import { numbers, spoken } from './web.mjs';
// @ts-ignore
import { VOICES } from './voices.mjs';
import { aloud, lines as wrap, short } from './words';

export type Item = { name?: string; text?: string; date?: string; image?: string; back?: string; value?: number; best?: boolean };
export type Line = {
  do: string; say?: string; show?: string | string[]; note?: string; size?: number; gain?: number; wait?: number; hold?: number; sync?: Record<string, string>;
  text?: string; recording?: string; step?: number; screen?: string; on?: string;
  items?: Item[]; number?: string; ask?: string; answer?: string | string[]; word?: string; image?: string;
};
export type FilmFile = {
  name: string; url: string; accent: string; look?: { floor?: 'paper' | 'night' | 'tint'; type?: 'modern' | 'classic' | 'friendly' | 'loud' }; /** whose product this film is about, when it is not theirs who make it */ not_by?: string; logo?: string; music?: string; /** louder or quieter, in dB */ mix?: { voice?: number; music?: number; effects?: number }; voice?: { style?: string; seeds?: number[]; engine?: string; file?: string };
  hook?: { page: { kind: 'article' | 'mail' | 'table' | 'code'; brand: string; title: string[]; small?: string; date?: string; after?: string; source: string }; copies?: number; lines: Line[] };
  terminal?: { recording: string; colors?: Record<string, string>; on?: Record<string, string>; lines: Line[] };
  room: { lines: Line[] }; end: { lines: Line[] }; facts?: { claim: string; source: string }[];
};
/** A place in film.json and what to put there; without a value the field is taken out. */
type Change = [path: string, to?: unknown];
/** Words that sound great and mean nothing. */
const EMPTY = /\b(revolutionary|revolutioni[sz]\w+|cutting[- ]edge|state[- ]of[- ]the[- ]art|seamless(ly)?|game[- ]?chang\w+|next[- ]level|innovative|unleash\w*|empower\w*|elevat(e|es|ing) your|delv\w+|in this video|welcome to|let'?s (dive|explore)|imagine a world|ever[- ]evolving|fast[- ]paced world|the future is (here|now)|limitless|endless possibilities|a testament to|tapestry|(change[sd]?|changing) everything|everything (changes|changed)|like never before|(a|the) new era|redefin\w+|reimagin\w+|supercharg\w+|(best|world)[- ](in[- ])?class|at your fingertips|harness(es|ing)? the|unlock(s|ing)? (the|your|new))\b/i;
export const problems: { where: string; what: string; fix: string; run?: Change }[] = [], hints: string[] = [];
export const bad = (where: string, what: string, fix: string, run?: Change) => { problems.push({ where, what, fix, run }); };
let film: unknown = {};
/** What stands in film.json at the place of a mistake now: whoever sees both sees what to change. */
const now = ({ where, what }: { where: string; what: string }) => { const at = where.replace(/^facts entry (\d+)/, 'facts.$1').replace(/ line (\d+)/, '.$1').replace(/, item (\d+)/, '.items.$1').replace(/, "(\w+)"$/, '.$1'), field = /^"(\w+)"/.exec(what)?.[1], v = (field && get(film, `${at}.${field}`)) ?? get(film, at), s = v === undefined ? '' : JSON.stringify(v); return s && s.length < 260 ? `\n    NOW: ${field && get(film, `${at}.${field}`) !== undefined ? `"${field}": ` : ''}${s}` : ''; };
export const hint = (where: string, what: string) => { hints.push(`${where}: ${what}`); };
/** Prints what was found. Mistakes end the run. */
export const report = (last = false) => {
  if (last || problems.length) for (const h of hints.splice(0)) console.log(`  note  ${h}`);
  if (!problems.length) return;
  console.log(`\n${problems.length} thing${problems.length > 1 ? 's' : ''} to fix in film.json before this can go on:\n`); problems.forEach((p, i) => console.log(`${i + 1}. ${p.where}: ${p.what}${now(p)}\n    FIX: ${p.fix}${p.run ? `\n    or run: ${command(...p.run)}` : ''}`)); process.exit(1);
};

const DO: Record<string, Record<string, string>> = {
  hook: { page: 'the first page fills the picture (1 to 4 lines)', many: 'hundreds of pages rise behind it (1 line)', time: 'light sweeps by, time passes (0 or 1 line)', strike: 'the title is struck through (0 or 1 line)', question: 'after the fall: the question your product answers (1 line, the last)' },
  terminal: { type: 'a command from the recording is typed', wide: 'the whole screen, seen from the side', think: 'big words over the blurred screen', mark: 'the accent block highlights `text` on the screen' },
  room: {
    words: 'a few huge letters of paper stand up, word by word', number: 'one number on flip cards', bars: '2 to 5 bars that grow, one of them is the block', timeline: 'the block walks from station to station', cards: '2 to 6 cards are dealt', stairs: '3 to 6 steps, the block climbs them', chat: 'a question is typed, the answer comes', photos: '1 to 4 real pictures on boards', symbol: 'the real symbol as a thing, unveiled', page: 'a real page of the web, a marker runs over its words',
    gate: 'a wall of slats turns and lets the light in', order: 'papers in a mess fly into rows', crowd: 'all move alike, one does not', maze: 'the long way through a maze, then the straight one', grow: 'one becomes two, four, five hundred', wave: 'a sea of pins becomes a word', bridge: 'planks close the gap between two sides', time: 'a sundial, the shadow goes round',
    screen: 'a picture of the app taken by `npm run shots`', pictures: 'before-and-after pictures that turn round (once)',
  },
  end: { name: 'the logo and the name', tagline: 'the last sentence' },
};
const TODO = 'WRITE HERE WHERE THIS CAN BE SEEN';
type Taken = { file: string; title: string; what?: string; year?: number; whole?: boolean; own?: boolean; /** one of the two symbols of a comparison */ sign?: boolean; /** who asks to be named, and the licence */ thanks?: string };
/** The real things that were fetched for this film (npm run things). */
export const taken = (): { symbol?: Taken; logo?: Taken; pages: Taken[]; pictures: Taken[]; /** fetched with npm run photo */ more: Taken[] } => { const t = existsSync('data/things.json') ? JSON.parse(readFileSync('data/things.json', 'utf8')) : {}; return { pages: [], pictures: [], ...t.taken, more: t.more ?? [] }; };
const wish = existsSync('wish.txt') ? readFileSync('wish.txt', 'utf8') : '';
/** A story may make up its numbers: its people are made up as well. */
const tale = existsSync('idea.txt') && idea(readFileSync('idea.txt', 'utf8')).v.kind === 'story';
/** The length the wish asks for, in seconds, or 0. */
export const asked = (): number => long(wish);
/** What they prove by themselves: the year and the words that stand with a picture, the headline of a page. */
const proof = () => { const t = taken(); return [t.symbol, t.logo, ...t.pages, ...t.pictures, ...t.more].flatMap((x) => (x ? [`${x.title} ${x.what ?? ''} ${x.year ?? ''}`] : [])).join(' ; '); };
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);
const TENS = /\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(?:thir|four|fif|six|seven|eigh|nine)teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|thousand|million|billion)\b/i;
const SMALL = /^(an?|the|to|of|in|on|at|by|for|with|from|into|and|or|but|so|than|then|as|if|that|which|who|how|what|where|when|why|is|are|was|were|be|been|has|have|had|do|does|can|could|will|would|it|its|it's|you|your|we|our|they|their|this|these|those|no|not|every|each|all|one)$/;
/** Numbers written in digits, without their commas. */
export const digits = (s: string) => (s.match(/\d[\d,.]*/g) ?? []).map((x) => x.replace(/[,.]+$/, '').replace(/,/g, ''));
export const shown = (l: Line) => (Array.isArray(l.show) ? l.show.join(' ') : l.show ?? '').replace(/\*/g, '');

export const readFilm = (): FilmFile => {
  if (!existsSync('film.json')) { console.log('There is no film.json yet. Run: npm run next'); process.exit(1); }
  const { value, wrong } = readJson('film.json'); if (wrong) { console.log(`${wrong}\n    FIX: correct this line`); process.exit(1); }
  film = value; const f = (group(value) ? value : {}) as FilmFile, acts = ['hook', 'terminal', 'room', 'end'] as const, main = ['name', 'url', 'accent', 'room', 'end'].filter((k) => !(k in f));
  for (const k of main) bad(k, 'is missing', k === 'room' || k === 'end' ? `add "${k}": { "lines": [ ... ] }, as in the example` : `add "${k}", as in the example`);
  let faults = main.length; const look = (o: unknown, where: string, kind: string) => { for (const x of form(o, where, kind)) { const at = where.replace(/^facts entry (\d+)/, 'facts.$1').replace(/ line (\d+)/, '.$1').replace(/, item (\d+)/, '.items.$1'), to = (k: string) => (at ? `${at}.${k}` : k); bad(x.where, x.what, x.fix, x.hard ? undefined : x.meant ? [to(x.meant), get(film, to(x.key))] : [to(x.key)]); if (x.hard) faults++; } };
  look(f, '', 'film'); look(f.voice, 'voice', 'voice'); look(f.look, 'look', 'look'); look(f.hook, 'hook', 'hook'); look(f.hook?.page, 'hook.page', 'page'); look(f.terminal, 'terminal', 'terminal'); look(f.room, 'room', 'scene'); look(f.end, 'end', 'scene'); if (Array.isArray(f.facts)) f.facts.forEach((x, i) => look(x, `facts entry ${i + 1}`, 'fact'));
  for (const act of acts) { const a = f[act]; if (!group(a)) continue; if (!('lines' in a!)) { faults++; bad(act, 'has no "lines"', `"${act}": { "lines": [ { "do": "${Object.keys(DO[act])[0]}", "say": "..." } ] }, as in the example`); } else if (Array.isArray(a!.lines)) a!.lines.forEach((l, i) => { look(l, `${act} line ${i + 1}`, 'line'); if (Array.isArray(l?.items)) l.items.forEach((x, k) => look(x, `${act} line ${i + 1}, item ${k + 1}`, 'item')); }); }
  // places of the draft that nobody has written yet come before everything else
  const open = (o: unknown, at: string): [string, string][] => (typeof o === 'string' ? (/\bTODO\b/.test(o) ? [[at, o.replace(/^.*?TODO\s*(say:|show:)?\s*/, '')]] : []) : o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => open(v, k === 'lines' ? at : `${at}${at ? '.' : ''}${Array.isArray(o) ? +k + 1 : k}`)) : []), blank = open(f, '');
  if (blank.length) { for (const [at, what] of blank) bad(at, 'is not written yet', `write here: ${what}`); report(true); }
  if (faults) { console.log(`film.json does not have the right form yet. This is the right form; it is the film of another product (film.example.json):\n\n${readFileSync('film.example.json', 'utf8')}`); report(true); } // with a wrong form nothing else can be checked
  const need = (v: unknown, where: string, fix: string) => { if (typeof v !== 'string' || !v.trim()) bad(where, 'is missing', fix); };
  need(f.name, 'name', 'the product\'s name, e.g. "name": "Stillup"'); need(f.url, 'url', 'where people find it, without https://, e.g. "url": "example.com"');
  if (!/^#[0-9a-f]{6}$/i.test(f.accent ?? '')) bad('accent', `"${f.accent}" is not a colour`, 'write the brand colour as # and six digits, e.g. "accent": "#e8895a"');
  if (f.logo && !existsSync(f.logo)) bad('logo', `the file ${f.logo} does not exist`, 'put the logo (SVG or PNG) into this folder and write its path, or leave "logo" out: then the accent block is the mark');
  if (f.voice?.style && !(f.voice.style in VOICES) && f.voice.style.length < 40) bad('voice.style', `there is no narrator "${f.voice.style}"`, `use one of: ${Object.entries(VOICES as Record<string, { about: string }>).map(([k, x]) => `"${k}" (${x.about})`).join(', ')}; or describe a person in one or two whole English sentences`, ['voice.style', 'documentary']);
  for (const [k, v] of Object.entries(f.mix ?? {})) if (!['voice', 'music', 'effects'].includes(k) || typeof v !== 'number' || v < -12 || v > 6) bad(`mix.${k}`, `${JSON.stringify(v)} is not possible`, '"mix": {"music": -2} makes the music 2 dB quieter. It knows voice, music and effects, each from -12 to 6');
  const scenes = f.room?.lines?.some((l) => !['screen', 'pictures'].includes(l.do)); if (!f.room?.lines?.length) bad('room', 'has no lines', 'every film needs lines here: the scenes in the order in which they come');
  for (const [k, list] of [['floor', ['paper', 'night', 'tint']], ['type', ['modern', 'classic', 'friendly', 'loud']]] as const) { const v = f.look?.[k]; if (v !== undefined && !(list as readonly string[]).includes(v)) bad(`look.${k}`, `"${v}" does not exist`, `use one of: ${list.map((x) => `"${x}"`).join(', ')}`, [`look.${k}`, list[0]]); }
  if (!f.end?.lines?.length) bad('end', 'has no lines', 'add two lines: {"do": "name", "say": ...} and {"do": "tagline", "say": ..., "show": ...}');
  for (const act of acts) {
    const lines = f[act]?.lines ?? [];
    lines.forEach((l, i) => {
      const at = `${act} line ${i + 1}`, kinds = DO[act];
      if (!(l.do in kinds)) bad(at, `"do": "${l.do}" does not exist here`, `use one of: ${Object.entries(kinds).map(([k, v]) => `"${k}" (${v})`).join(', ')}`);
      const unseen = l.do === 'type' ? i > 0 && i < lines.length - 1 && 'the typed command' : l.do === 'name' ? 'the name' : act === 'hook' && (l.do === 'time' || l.do === 'strike') && 'the page';
      if (l.show && unseen) hint(at, `the words in "show" are not seen here, because ${unseen} is the picture at this moment. Leave "show" out`); if (l.note && act !== 'room' && !['many', 'wide'].includes(l.do)) hint(at, '"note" is not seen here; it works with "many", "wide" and in the room');
      if (l.say && /\d/.test(l.say)) bad(at, `"say" holds the digits ${digits(l.say).join(', ')}`, 'write numbers the way they are spoken: "Five hundred and forty-two papers", "twenty twenty", "ninety percent"', [`${act}.${i + 1}.say`, aloud(l.say)]);
      for (const k of ['screen', 'recording'] as const) if (l[k] && !/^[\w-]+$/.test(l[k]!)) bad(at, `"${k}": "${l[k]}" cannot be a name`, 'only letters, digits and - are possible; use the same name in the other file', [`${act}.${i + 1}.${k}`, l[k]!.replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'one']);
      const plain = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''); if (l.on && l.say && !words(l.say).some((w) => plain(w) === plain(l.on!))) bad(at, `"on": "${l.on}" is not a word of "say"`, `use one of its words: ${words(l.say).map(plain).join(', ')}; or leave "on" out`, [`${act}.${i + 1}.on`]);
      if (l.say && /[*_#<>\[\]{}|]/.test(l.say)) bad(at, '"say" holds signs that cannot be spoken', 'plain words, commas, full stops, question marks and ... only');
      if (l.say && words(l.say).length > 16) bad(at, `"say" has ${words(l.say).length} words, which takes more than 6 seconds`, 'at most 12 words is best, 16 is the limit; cut it, or make two lines of it');
      if (l.gain !== undefined && Math.abs(l.gain) > 6) bad(at, `"gain": ${l.gain} is too much`, 'it makes one line a little louder or quieter: between -6 and 6', [`${act}.${i + 1}.gain`, l.gain < 0 ? -6 : 6]);
      if (l.show && words(shown(l)).length > 11) bad(at, `"show" has ${words(shown(l)).length} words; nobody reads that much while listening`, 'choose the 2 to 6 words of the sentence that matter most', [`${act}.${i + 1}.show`, short(shown(l))]);
      if (((Array.isArray(l.show) ? l.show.join(' ') : l.show ?? '').match(/\*/g) ?? []).length % 2) bad(at, '"show" has a * without a partner', 'put one * before and one * after the words in the accent colour: "Does it still *stand?*"');
      if (l.show && /["“”]|\b[A-Z]{4,}\b.*\b[A-Z]{4,}\b/.test(shown(l))) hint(at, 'the words on screen work best in normal sentence case, without quotation marks');
      if (l.note && words(l.note).length > 9) bad(at, '"note" is too long', 'a source or a few words of context, at most 9 words');
    });
  }
  // nothing of the example may stay in somebody's own film
  const sample = JSON.parse(readFileSync('film.example.json', 'utf8')) as FilmFile, every = (x: FilmFile) => acts.flatMap((act) => (x[act]?.lines ?? []).map((l, i) => ({ at: `${act} line ${i + 1}`, l })));
  if (f.name !== sample.name) { const old = new Set(every(sample).map((x) => x.l.say)), seen = new Set(every(sample).map((x) => shown(x.l))); for (const { at, l } of every(f)) if (l.say && old.has(l.say)) bad(at, `"${l.say}" is still the text of the example`, 'write your own sentence about your product'); else if (l.show && seen.has(shown(l))) bad(at, `"show" is still the text of the example`, 'show the 2 to 6 most important words of your own sentence', l.say ? [`${at.replace(' line ', '.')}.show`, short(l.say, 6, at.startsWith('room') ? 26 : 60)] : undefined); const notes = new Set(every(sample).map((x) => x.l.note).filter(Boolean)); for (const { at, l } of every(f)) if (l.note && notes.has(l.note)) bad(at, `"note" is still the text of the example: "${l.note}"`, 'say in a few words what is real here and what is an example, or leave "note" out if everything is real', [`${at.replace(' line ', '.')}.note`, 'A real run on example data.']); if (f.url === sample.url) bad('url', 'is still the address of the example', 'write where people find your product'); if (JSON.stringify(f.hook?.page?.title ?? 0) === JSON.stringify(sample.hook?.page.title)) bad('hook.page.title', 'is still the title of the example', 'write the title of your own page'); }
  const count = (a: { lines: Line[] } | undefined, d: string) => a?.lines.filter((l) => l.do === d).length ?? 0, h = f.hook, t = f.terminal;
  const told = every(f).filter((x) => x.l.say), same = (x: string) => x.toLowerCase().replace(/[^a-z]+/g, ' ').trim(); // every line has a thought of its own
  told.forEach(({ at, l }, i) => { const j = told.findIndex((x) => same(x.l.say!) === same(l.say!)); if (j < i && l.do !== 'name') bad(at, `"say" is the same sentence as in ${told[j].at}`, 'say something new here, or take this line out', ['wide', 'think', 'time'].includes(l.do) || (['page', 'mark', 'screen'].includes(l.do) && count(f[at.split(' ')[0] as 'hook'], l.do) > 1) ? [at.replace(' line ', '.')] : undefined); });
  // the words on the screen belong to the voice: a short caption of its own is fine ("Found again."), a sentence that is not spoken here is not
  const core = (x: string) => x.toLowerCase().split(/[^\p{L}']+/u).filter((w) => w && !SMALL.test(w)).map((w) => w.replace(/(ing|ed|es|s|ly)$/, '').slice(0, 5)), part = (a: string, b: string) => { const w = core(a), v = new Set(core(b)); return w.length ? w.filter((x) => v.has(x)).length / w.length : 1; };
  told.forEach(({ at, l }) => { const s = shown(l), own = part(s, l.say!); if (words(s).length < 4 || own === 1) return; const other = core(s).length > 1 ? told.find((x) => x.l !== l && part(s, x.l.say!) === 1) : undefined;
    if (other || (own < 0.34 && words(s).length > 4)) bad(at, `the voice says "${l.say}", but the screen shows "${s}"${other ? `, and that is said in ${other.at}` : ''}`, 'show the 2 to 6 most important words of the sentence that is spoken here', [`${at.replace(' line ', '.')}.show`, short(l.say!, 6, at.startsWith('room') ? 26 : 60)]); });
  every(f).forEach(({ at, l }) => { const list = [l.show ?? []].flat(), last = list[list.length - 1]?.trim() ?? '', path = `${at.replace(' line ', '.')}.show`; // sentences end like sentences; "npm install x" is none
    if (!/^[*"“]?[\p{Lu}\p{N}]/u.test(list[0] ?? '') || words(shown(l)).length < 3 || !/[\p{L}\p{N}]\*?$/u.test(last) || !/[.!?…]["”]?$/.test(l.say?.trim() ?? '') || problems.some((x) => x.run?.[0] === path)) return;
    const end = l.say!.trim().endsWith('?') ? '?' : '.', whole = last.endsWith('*') ? `${last.slice(0, -1)}${end}*` : last + end; bad(at, `"${shown(l)}" ends without a full stop, unlike the other sentences on the screen`, `put "${end}" at its end`, [path, Array.isArray(l.show) ? [...l.show.slice(0, -1), whole] : whole]); });
  every(f).forEach(({ at, l }, i, all) => { // and they begin like sentences, also when they are cut out of the middle of a spoken one
    const list = [l.show ?? []].flat(), w = list[0]?.match(/^\*?(\p{Ll}[\p{Ll}'’-]*)(?=[\s*.,!?…]|$)/u)?.[1], before = i ? shown(all[i - 1].l) : '', path = `${at.replace(' line ', '.')}.show`; if (!w || !l.say || !/[.!?…]\*?$/.test(list[list.length - 1].trim()) || /[,:;…–-]$/.test(before) || f.name.startsWith(w) || /^(npm|npx|pnpm|yarn|git|pip|uv|curl|ssh|docker|node|deno|bun|cargo|brew|python|go)$/.test(w) || problems.some((x) => x.run?.[0] === path)) return;
    const said = words(l.say), k = said.findIndex((x) => x.replace(/[^\p{L}\p{N}'’-]/gu, '') === w); if (k < 1 || /[.!?]$/.test(said[k - 1])) return; // spelled like this at the beginning of a spoken sentence too: a name
    const big = list[0].replace(w, w[0].toUpperCase() + w.slice(1)); bad(at, `"${shown(l)}" begins with a small letter`, 'begin it with a capital letter, as a sentence', [path, Array.isArray(l.show) ? [big, ...l.show.slice(1)] : big]); });
  if (h) {
    const order = h.lines.map((l) => ['page', 'many', 'time', 'strike', 'question'].indexOf(l.do)); if (order.some((x, i) => i && x < order[i - 1])) bad('hook', 'its lines are in the wrong order', 'the order is: page (1 to 4 lines), many, time, strike, question. "time" and "strike" can be left out');
    for (const d of ['page', 'many', 'question']) if (!count(h, d)) bad('hook', `has no line with "do": "${d}"`, `add one: ${DO.hook[d]}`);
    for (const d of ['many', 'time', 'strike', 'question']) if (count(h, d) > 1) bad('hook', `has ${count(h, d)} lines with "do": "${d}"`, 'keep the best one and drop the others'); if (count(h, 'page') > 4) bad('hook', 'has more than 4 "page" lines', 'keep it under 4: the hook must not take longer than 22 seconds');
    h.lines.forEach((l, i) => { if (!l.say && l.do !== 'time') bad(`hook line ${i + 1}`, 'says nothing', 'every line of the hook needs "say"'); });
    const p = h.page; if (!p) bad('hook.page', 'is missing', 'describe the page the film opens on: {"kind": "article", "brand": ..., "title": [...], "source": ...}'); else {
      if (!['article', 'mail', 'table', 'code'].includes(p.kind)) bad('hook.page.kind', `"${p.kind}" does not exist`, 'use "article" (text and a chart), "mail" (a letter), "table" (an invoice or a list) or "code" (a source file)');
      if (!Array.isArray(p.title) || !p.title.length || p.title.length > 4) bad('hook.page.title', 'must be a list of 1 to 4 short lines', 'break the title yourself, at most 24 letters a line: ["Room-temperature", "superconductivity in", "a carbonaceous", "sulfur hydride"]');
      else p.title.forEach((l, i) => { if (l.length > 26) bad(`hook.page.title line ${i + 1}`, `has ${l.length} letters and would be printed too small`, 'at most 24 letters a line, up to 4 lines', ['hook.page.title', wrap(p.title)]); });
      if (!p.brand) bad('hook.page.brand', 'is missing', 'the small heading at the top of the page, e.g. the journal, the sender or the file name');
      else { const room = 54 - Math.max(p.date?.length ?? 0, p.after?.length ?? 0); if (p.brand.length > room) bad('hook.page.brand', `has ${p.brand.length} letters and would be printed too small beside the date`, `at most ${room} letters`, ['hook.page.brand', short(p.brand, 6, room).replace(/\.$/, '')]); }
      if (p.after && !p.date) bad('hook.page.after', 'needs a "date" that it replaces', 'add "date", or leave "after" out');
      if (!p.source || !(p.source === 'illustration' || /^https?:\/\/\S+\.\S+/.test(p.source))) bad('hook.page.source', p.source ? `"${p.source}" is not a web address` : 'is missing', 'write "illustration" when the page is an example that claims nothing about a real person, company or paper. For a real page, write the address where it can be read, with https://', ['hook.page.source', 'illustration']);
    }
    if (h.copies !== undefined && (h.copies < 20 || h.copies > 700)) bad('hook.copies', `${h.copies} pages cannot be shown`, 'between 20 and 700', ['hook.copies', h.copies < 20 ? 20 : 700]);
  }
  if (t) {
    if (t.lines[0]?.do !== 'type') bad('terminal line 1', 'must be the command that starts the product', 'make the first line {"do": "type", "say": "This is ...", "show": "This is *...*"}');
    if (!t.recording) bad('terminal.recording', 'is missing', 'the name of a recording from terminal.json, e.g. "recording": "session"');
    t.lines.forEach((l, i) => { if (l.do === 'mark' && !l.text) bad(`terminal line ${i + 1}`, '"mark" needs "text"', 'write the exact words on the recorded screen that the accent block should cover, e.g. "text": "3 broken links"'); if ((l.do === 'wide' || l.do === 'think') && !l.show) bad(`terminal line ${i + 1}`, `"${l.do}" needs "show"`, 'the words that stand big in the picture', l.say ? [`terminal.${i + 1}.show`, short(l.say)] : undefined); });
    if (!count(t, 'mark')) bad('terminal', 'has no "mark"', 'the one thing the viewer must see in the terminal needs a line {"do": "mark", "text": ...}');
    if (t.lines.length > 9) bad('terminal', `has ${t.lines.length} lines`, 'at most 9');
  }
  f.room?.lines?.forEach((l, i) => { const at = `room line ${i + 1}`; if (l.do === 'screen' && !l.screen) bad(at, '"screen" needs the name of a picture from shots.json', 'e.g. {"do": "screen", "screen": "dashboard", "say": ..., "show": ...}'); if (!l.show && ['screen', 'pictures'].includes(l.do)) bad(at, 'shows no words', 'add "show": 2 to 6 words that stand on top of the picture', l.say ? [`room.${i + 1}.show`, short(l.say, 6, 26)] : undefined); if (!l.say) bad(at, 'says nothing', 'add "say"'); if (l.do === 'page' && l.show) bad(at, '"show" does nothing here: the page itself is what one reads', 'take it out. The words over which the marker runs stand in "text"', [`room.${i + 1}.show`]); if (l.note && l.do === 'screen') bad(at, '"note" would lie on the screen', 'notes work with "pictures", "many" and "wide"', [`room.${i + 1}.note`]); });
  if (count(f.room, 'screen') > 5) bad('room', `has ${count(f.room, 'screen')} screens`, 'at most 5, and 3 or 4 are better: show the ones that matter'); if (f.room?.lines?.length && !scenes && !count(f.room, 'screen')) bad('room', 'has no "screen" line', 'at least one screen of the real product'); if (count(f.room, 'pictures') > 1) bad('room', 'has more than one "pictures" line', 'keep one'); if (f.room?.lines?.[0]?.do === 'pictures') bad('room line 1', 'cannot be "pictures"', 'start with a screen, put the pictures second or third');
  if (f.end && (f.end.lines.length !== 2 || f.end.lines[0]?.do !== 'name' || f.end.lines[1]?.do !== 'tagline')) bad('end', 'needs exactly two lines', 'first {"do": "name", "say": ...}, then {"do": "tagline", "say": ..., "show": ...}');
  if (scenes) { // the scenes of the stage: each picture once, nothing empty, bars that do not lie
    const R = f.room.lines, seen = new Map<string, number>(), most: Record<string, number> = { timeline: 3, words: 2, screen: 5, page: 2 }; R.forEach((l, i) => { const at = `room line ${i + 1}`, n = (seen.get(l.do) ?? 0) + 1; seen.set(l.do, n); if (n > (most[l.do] ?? 1)) bad(at, `is the picture "${l.do}" once more`, `every picture is strong only once. Take another one here: ${Object.keys(DO.room).filter((k) => !R.some((x) => x.do === k) && !['screen', 'pictures', 'photos', 'symbol', 'page'].includes(k)).join(', ')}`); if (l.do === 'words' && R[i - 1]?.do === 'words') bad(at, 'stands directly after another "words"', 'put a picture between them');
      const path = `room.${i + 1}`; (Array.isArray(l.items) ? l.items : []).forEach((x, k) => { for (const [key, len] of [['name', 26], ['date', 20], ['back', 26], ['text', 64]] as const) if ((x[key]?.length ?? 0) > len) bad(`${at}, item ${k + 1}`, `"${key}" has ${x[key]!.length} letters and would be printed too small`, `at most ${len} letters`, [`${path}.items.${k + 1}.${key}`, short(x[key]!, 9, len).replace(/\.$/, '')]); if (l.do === 'bars' && (x.text?.length ?? 0) > 14) bad(`${at}, item ${k + 1}`, `"text" has ${x.text!.length} letters, and it stands on a narrow bar`, 'only the number, as one reads it: "9K", "2.5 million"'); else if (words(x.text ?? '').length > 9) bad(`${at}, item ${k + 1}`, `"text" has ${words(x.text!).length} words; nobody reads that much while listening`, 'at most 7 words', [`${path}.items.${k + 1}.text`, short(x.text!, 7, 64).replace(/\.$/, '')]); if (l.do === 'timeline' && !x.name) bad(`${at}, item ${k + 1}`, 'has no "name"', 'what is new at this station, 1 to 3 words');
        const read = numbers(x.text ?? '') as { v: number }[]; if (l.do === 'bars' && typeof x.value === 'number' && read.length && !read.some((n) => Math.abs(n.v - x.value!) <= Math.abs(x.value!) * 0.02)) bad(`${at}, item ${k + 1}`, `the bar is ${x.value} high, but "${x.text}" is written on it`, 'both must be the same number, or the picture lies: "value": 9000, "text": "9K"'); }); });
    if (R.length < Math.min(4, fits(wish))) bad('room', `has only ${R.length} line${R.length > 1 ? 's' : ''}`, 'a film needs 5 to 7 scenes'); if (R.length > 9) bad('room', `has ${R.length} lines, and the film becomes too long`, 'at most 9, and 5 to 7 are better: take the weakest out'); if (['cards', 'bars', 'stairs', 'timeline', 'bridge', 'number'].includes(R[0]?.do) && f.look) hint('room line 1', `"${R[0].do}" is a list or a number. A film grips more when it begins with a picture: gate, crowd, maze, order, wave, time or words`);
  }
  if (scenes) { // the real things that were fetched have to be seen
    const t = taken(), R = f.room.lines, all = JSON.stringify(f), used = (x?: Taken) => !!x && all.includes(`"${x.file}"`), real = [...t.pages, ...t.pictures], cards = R.flatMap((l, i) => (l.do === 'cards' ? (l.items ?? []).map((x, k) => ({ at: `room line ${i + 1}, item ${k + 1}`, file: x.image })) : [])), n = R.length + 1;
    if (t.symbol && !used(t.symbol) && !used(t.logo)) bad('room', `the real symbol (${t.symbol.file}) is nowhere to be seen`, `give it its own scene, best the second one: {"do": "symbol", "image": "${t.symbol.file}", "say": "a sentence with the name in it", "show": "2 to 4 of its words"}`);
    if (real.length && !real.some(used)) bad('room', `nothing real is shown, although it lies in photos/: ${real.map((x) => x.file).join(', ')}`, `put it into the film: ${t.pictures.length ? `{"do": "photos", "say": "...", "items": [{"image": "${t.pictures[0].file}", "name": "what one sees"}]}` : `{"do": "page", "image": "${t.pages[0].file}", "say": "...", "text": "words that stand on this page"}`}${n > 9 ? ', in the place of the weakest scene' : ''}. If the film is better without: npm run things -- none "why"`);
    else { const left = real.filter((x) => !used(x)); if (left.length) hint('room', `not used: ${left.map((x) => x.file).join(', ')}`); }
    for (const c of cards) if ([...t.pictures, ...t.more].some((x) => x.whole && x.file === c.file)) bad(c.at, `"${c.file}" has to be shown whole and unchanged, and a card cuts it`, 'show it in "photos" or on a "timeline", or take "image" out here');
    R.forEach((l, i) => { if (l.do === 'symbol' && [...t.pages, ...t.pictures, ...t.more].some((x) => !x.sign && x.file === l.image)) bad(`room line ${i + 1}`, `"${l.image}" is a photograph and no symbol`, t.symbol ? `the symbol is "image": "${t.symbol.file}". A photograph belongs into "do": "photos"` : 'show it with "do": "photos"', t.symbol && [`room.${i + 1}.image`, t.symbol.file]); });
    if (t.symbol && !t.symbol.own && !f.not_by && !/^\W*8[.):].*\bthe person\b/im.test(existsSync('idea.txt') ? readFileSync('idea.txt', 'utf8') : '') && used(t.symbol)) bad('not_by', 'is missing: the film shows the symbol of somebody else', 'write whose it is, and the last picture says that the film is not by them: "not_by": "Google". If the person works for them: answer 8 in idea.txt is then "the person"');
  }
  if (scenes && !tale) { // what the voice says must be a number of the facts; rounding and the years between two dates are fine
    const all = [...(f.facts ?? []).map((x) => x.claim ?? ''), f.name, proof()].join(' ; '), known = [...([...numbers(all), ...spoken(all)] as { v: number }[]).map((x) => x.v), ...(/%|\bpercent\b/i.test(all) ? [100] : [])] /* percent means: of a hundred */, years = [...known.filter((v) => v > 1000 && v < 2101), new Date().getFullYear()], apart = years.flatMap((a) => years.map((b) => Math.abs(a - b)));
    every(f).forEach(({ at, l }) => { for (const n of spoken(l.say ?? '') as { v: number; year: boolean; text: string }[]) if (n.v > 12 && !known.some((k) => (n.year ? k === n.v : Math.abs(k - n.v) <= Math.abs(k) * 0.06)) && !(n.v < 1000 && apart.some((y) => Math.abs(y - n.v) <= Math.max(1, y * 0.06)))) bad(at, `the voice says "${n.text}", and no fact has this number`, 'say the number as it stands in "facts", or take it out of the sentence. A true number that is missing there needs an entry with its page: {"claim": ..., "source": "https://..."}'); });
  }
  every(f).forEach(({ at, l }) => { const all = [l.say, shown(l), ...(l.items ?? []).flatMap((x) => [x.name, x.text, x.back]), l.answer].flat().join(' '), m = EMPTY.exec(all); if (m) bad(at, `"${m[0]}" says nothing; it could stand in any film`, 'say instead what one can see, count or feel: "It reads a whole book in a minute"'); });
  // numbers must come from somewhere
  const seen = proof();
  if (!tale) for (const act of acts) f[act]?.lines.forEach((l, i) => {
    const claims = [...(f.facts ?? []).map((x) => x.claim ?? ''), seen].join(' '), said = (l.say ?? '').toLowerCase();
    const known = (n: string) => digits(claims).includes(n) || f.name.includes(n) || (numbers(claims) as { v: number }[]).some((x) => x.v === +n.replace(/,/g, '')), more = act === 'room' && scenes ? [l.number, l.ask, l.answer, l.word, ...(l.items ?? []).flatMap((x) => [x.date, x.name, x.text, x.back])].flat().filter(Boolean).join(' | ') : '';
    for (const [n, whole] of [...digits(shown(l)).map((n) => [n, shown(l)]), ...[...more.matchAll(/\d[\d,]*(?:\.\d+)?/g)].map((m) => [m[0].replace(/,$/, ''), more.slice(0, m.index).split(' | ').pop()! + more.slice(m.index).split(' | ')[0]])]) if (!known(n) && !(numbers(claims) as { v: number }[]).some((x) => (numbers(whole) as { v: number }[]).some((y) => y.v === x.v && `${y.v}`.length >= n.replace(/\D/g, '').length)) && !problems.some((x) => x.what.startsWith(`the number ${n} has`))) bad(`${act} line ${i + 1}`, `the number ${n} has no source`, `add it to "facts", with the address or the command where everybody can see it. If you cannot say where it comes from, take the number out: never invent one`, [`facts.${(f.facts ?? []).length + 1 + problems.filter((x) => x.run?.[0].startsWith('facts.')).length}`, { claim: whole, source: TODO }]);
    if (TENS.test(said) && /\b(hundred|thousand|million|billion|percent|times)\b/.test(said) && !digits(shown(l)).length && !(f.facts ?? []).length) bad(`${act} line ${i + 1}`, 'a spoken number has no source', 'add it to "facts" with its source, or take it out');
  });
  for (const [i, x] of (f.facts ?? []).entries()) if (x.source?.includes(TODO)) bad(`facts entry ${i + 1}`, `"source" does not say yet where the number comes from`, 'write the address or the command that prints it, for example: "printed by: stillup check site"'); else if (!x.claim || !x.source || x.source.length < 8) bad(`facts entry ${i + 1}`, 'needs "claim" and "source"', '{"claim": "542 papers cite it", "source": "https://api.crossref.org/works/..."}');
  return f;
};
