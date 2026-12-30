// What a wish can become: eight kinds of films, three directions for each. A direction is a storyboard: the look, the typeface
// and the scenes in their order, each with what its line has to say. npm run draft turns one into film.json, to be filled in.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

export const KINDS = {
  launch: 'something new is shown to the world, and it cannot be run on this computer',
  history: 'how something came to be: versions, years, a company, a place, an invention',
  explain: 'how something works, or what it means',
  compare: 'two or more things next to each other, or before and after',
  numbers: 'a result, a report, a year in figures',
  invite: 'an event, an opening, a course, a job: people should come',
  portrait: 'one person, one team, one company or one place',
  idea: 'a feeling, an opinion, a poem, a mood; it needs no facts',
  product: "the person's own app, website or command line tool, which can be run or photographed right here",
};
const HEAR = [
  ['history', /\bhistor|\bevolution|\btimeline|\bthrough the years|\bover the years|\bversions?\b|\bgenerations?\b|\bstory of\b|\bhow .* began|\borigins?\b|\bpast\b/], ['compare', /\bversus\b|\bvs\b|\bcompar|\bbetter than|\bdifference between|\bbefore and after/], ['invite', /\binvit|\bconference|\bmeet-?up|\bwedding|\bparty|\bfestival|\bworkshop|\bgrand opening|\bhiring|\bjoin us|\bevent\b|\bbirthday/],
  ['explain', /\bexplain|\bhow (do|does|to|is|are)\b|\bwhat (is|are)\b|\bwhy\b|\bguide\b|\bintroduction to|\blearn/], ['numbers', /\breport|\bresults?\b|\bstatistic|\bnumbers\b|\brevenue|\bgrowth\b|\byear in review|\brecap/], ['product', /\bmy (app|site|website|product|tool|project|repo|cli|startup)\b|\bour (app|site|website|product|tool|project)\b|\bthis (repo|project|app|tool)\b/],
  ['portrait', /\bportrait|\bbiograph|\blife of|\babout (me|him|her|my|our)\b|\btribute|\bwho (is|was)\b/], ['launch', /\blaunch|\bannounc|\breleas|\bintroduc|\btrailer|\bteaser|\bpromo|\bunveil|\bcoming soon/], ['idea', /\bpoem|\bfeeling|\bmood|\bmotivat|\binspir|\bidea\b|\bdream/],
];
/** The kind that a wish sounds like. */
export const sounds = (wish) => HEAR.find(([, r]) => r.test(wish.toLowerCase()))?.[0] ?? 'explain';

/** The films that stand beside this one, the last one first: a new film should not be the twin of an old one. */
export const before = () => {
  const read = (d) => { try { const p = join('..', d, 'film.json'), f = JSON.parse(readFileSync(p, 'utf8')); return f.look && f.room?.lines ? [{ name: d, look: { floor: 'paper', type: 'modern', ...f.look }, scenes: [...new Set(f.room.lines.map((l) => l.do))], at: statSync(p).mtimeMs }] : []; } catch { return []; } };
  try { return readdirSync('..').filter((d) => d !== basename(process.cwd()) && existsSync(join('..', d, 'wish.txt'))).flatMap(read).sort((a, b) => b.at - a.at).slice(0, 3); } catch { return []; }
};

/** What goes with a look: the music and the narrator. */
export const sound = ({ floor, type }) => ({ modern: [floor === 'night' ? 'mountains' : 'autofahren', 'documentary'], classic: ['dreaming', 'storyteller'], friendly: ['hollidays', 'friend'], loud: ['masters', 'trailer'] })[type];

const s = (what) => `TODO say: ${what}`, w = (what) => `TODO show: ${what}`;
const L = { // what a line of each kind looks like before it is written
  gate: (a) => ({ do: 'gate', say: s(a), show: w('2 to 5 of these words, one of them *marked*') }), words: (a) => ({ do: 'words', say: s(a), show: w('the 2 to 5 words of it that count, one of them *marked*') }), number: (a) => ({ do: 'number', say: s(a), number: 'TODO the number, at most 10 signs, for example 1,240 or 94%', show: w('what the number counts, 2 to 5 words, no full stop') }),
  bars: (a) => ({ do: 'bars', say: s(a), show: w('2 to 5 words'), items: ['first', 'second', 'third, the one that counts'].map((x, i) => ({ name: `TODO ${x}`, value: 'TODO its number', text: 'TODO the number as one reads it, like 9K', ...(i === 2 ? { best: true } : {}) })) }), timeline: (a, n = 2, date = 'month and year, or the year') => ({ do: 'timeline', say: s(a), items: Array.from({ length: n }, () => ({ date: `TODO ${date}`, name: 'TODO 1 to 3 words', text: 'TODO what was new, at most 7 words' })) }),
  cards: (a, n = 3) => ({ do: 'cards', say: s(a), show: w('2 to 5 words'), items: Array.from({ length: n }, () => ({ name: 'TODO 1 or 2 words', text: 'TODO at most 6 words' })) }), turned: (a, n = 3) => ({ do: 'cards', say: s(a), show: w('2 to 5 words'), items: Array.from({ length: n }, () => ({ name: 'TODO before, 1 or 2 words', back: 'TODO after, 1 or 2 words' })), on: 'TODO the word of "say" at which the cards turn' }),
  stairs: (a, n = 4) => ({ do: 'stairs', say: s(a), show: w('2 to 4 words'), items: Array.from({ length: n }, (_, i) => ({ name: `TODO step ${i + 1}, 1 or 2 words` })) }), chat: (a) => ({ do: 'chat', say: s(a), show: w('2 to 4 words'), ask: 'TODO the question somebody types, at most 40 letters', answer: ['TODO the answer, at most 5 words', 'TODO its second line, at most 5 words'] }), bridge: (a) => ({ do: 'bridge', say: s(a), show: w('2 to 4 words'), items: [{ name: 'TODO the one side, 1 or 2 words' }, { name: 'TODO the other side, 1 or 2 words' }], on: 'TODO the word of "say" at which the block goes over' }),
  photos: (a) => ({ do: 'photos', say: s(a), show: w('2 to 4 words') }), symbol: (a) => ({ do: 'symbol', say: s(`${a}. It is unveiled at the word with which you say the name`), show: w('2 to 4 of these words, one of them *marked*') }), page: (a) => ({ do: 'page', say: s(a), text: 'TODO the 3 to 10 words of this page over which the marker runs, letter by letter as they stand there' }),
  wave: (a) => ({ do: 'wave', say: s(a), word: 'TODO the name, at most 10 letters' }), order: (a) => ({ do: 'order', say: s(a), show: w('2 to 4 words'), on: 'TODO the word of "say" at which order comes' }),
  crowd: (a) => ({ do: 'crowd', say: s(a), show: w('2 to 4 words'), on: 'TODO the word of "say" at which all turn to the one' }), maze: (a) => ({ do: 'maze', say: s(a), show: w('2 to 4 words'), on: 'TODO the word of "say" at which the walls fall' }), grow: (a) => ({ do: 'grow', say: s(a), show: w('2 to 4 words') }), time: (a) => ({ do: 'time', say: s(a), show: w('2 to 4 words') }),
};
/** A direction. Each line is one scene; where several stand in a line, the first one that is possible is taken: a symbol, a page
 *  or photos need the real thing (npm run things), and without it the scene behind them takes the place, or none. */
const d = (name, picture, floor, type, ...lines) => ({ name, picture, look: { floor, type }, lines: lines.map((x) => (Array.isArray(x[0]) ? x : [x])) });
const NAMED = ['symbol', 'a sentence with the name in it'], WAVE = ['wave', 'a sentence with the name in it'], CORE = ['words', 'the thought of the film in at most 6 words'];
export const DIRECTIONS = {
  launch: [
    d('The door', 'a wall opens and the light comes in', 'night', 'loud', ['gate', 'what was shut until today, and now opens'], [NAMED, CORE], [['page', 'what its makers wrote on that day, told in your words']], ['cards', 'three things it can do, named one after the other'], [['photos', 'what one sees in these pictures, and what it means for the viewer'], ['chat', 'what somebody will ask it first']], ['grow', 'who will have it soon']),
    d('The knot', 'the long way through a maze, until the walls fall', 'paper', 'modern', ['maze', 'how tiresome it was until now, and that it is simple now'], [NAMED, CORE], ['stairs', 'how it goes, step by step, each step named'], [['photos', 'what one sees in these pictures, and what it means for the viewer']], [['page', 'the sentence that proves it, told in your words'], ['number', 'the one number that proves it']], ['crowd', 'what makes it different from all the others']),
    d('Out of the noise', 'a mess finds its order, and a name rises', 'tint', 'friendly', ['order', 'what lay about in a mess, and that it finds its place now'], [NAMED, WAVE], [['page', 'what its makers wrote on that day, told in your words']], ['cards', 'three things it can do, named one after the other'], [['photos', 'what one sees in these pictures, and what it means for the viewer'], ['bridge', 'which two sides it brings together']], ['bars', 'how much more it can do than what was there before']),
  ],
  history: [
    d('The road', 'the block walks along a road, and every year puts up a sign', 'paper', 'classic', ['time', 'how long ago it began, and how the world was then'], ['timeline', 'the first stations, named one after the other'], ['timeline', 'the next stations'], [['symbol', 'a sentence with the name in it: what it had become by then']], [['page', 'the greatest step, as it was announced, told in your words'], ['bars', 'how much it has grown from the first to the last']], ['words', 'what has stayed the same all the time, in at most 6 words']),
    d('The climb', 'a door opens, then it goes up step by step', 'night', 'modern', ['gate', 'the day on which it began'], [NAMED, ['number', 'a number from the beginning that surprises']], ['timeline', 'the stations in the middle', 3], [['photos', 'how it looked then, and how it looks now'], ['stairs', 'what it learned, step by step, each step named']], [['page', 'the greatest step, as it was announced, told in your words'], ['grow', 'how far it has spread by now; a number only if it stands in facts.txt']], CORE),
    d('The one', 'all do the same, one goes its own way', 'tint', 'loud', ['crowd', 'what all the others did at that time, and that one did not'], [NAMED, WAVE], ['timeline', 'the first stations, named one after the other'], ['timeline', 'the next stations'], [['photos', 'what one sees in these pictures, and what it changed'], ['page', 'the greatest step, as it was announced, told in your words'], ['number', 'the largest number of this story']], ['words', 'what comes next, in at most 6 words']),
  ],
  explain: [
    d('The question', 'somebody types the question that everybody has', 'paper', 'friendly', ['chat', 'why everybody asks this question'], [NAMED, ['maze', 'why it looks difficult, and that it is not']], [['photos', 'what it looks like in reality']], ['stairs', 'how it goes, step by step, each step named'], [['page', 'the sentence that says it best, told in your words'], ['number', 'a number that shows how large, fast or small it is']], ['words', 'the whole answer in at most 6 words']),
    d('Taken apart', 'the parts lie about, then each one finds its place', 'night', 'modern', ['words', 'the claim that surprises, in at most 6 words'], [NAMED, ['order', 'that it is made of many small parts which work together']], [['photos', 'what it looks like in reality']], ['cards', 'the three parts by name, and what each one does'], [['page', 'the sentence that says it best, told in your words'], ['bridge', 'how it gets from the one side to the other']], ['grow', 'what becomes of it in the end']),
    d('One day', 'a sundial, and the shadow goes round', 'tint', 'classic', ['time', 'that it happens all day long and nobody sees it'], [NAMED, ['crowd', 'what everybody believes, and what is true instead']], [['photos', 'what one sees when one looks closely']], ['number', 'the number that proves it'], ['turned', 'three things that look one way and are another'], [['page', 'the sentence that says it best, told in your words'], ['wave', 'a sentence with the word one should remember']]),
  ],
  compare: [
    d('Two sides', 'two sides, a gap, and a bridge', 'paper', 'modern', ['bridge', 'what stands on the one side and what on the other'], [['photos', 'who stands against whom, both named']], ['cards', 'what counts when one chooses, named one after the other'], ['bars', 'the difference in numbers'], [['page', 'what the one of them says about itself, told in your words'], ['crowd', 'what only the one of them can do']], ['words', 'the verdict in at most 6 words']),
    d('The race', 'huge letters, then bars that shoot up', 'night', 'loud', ['words', 'who runs against whom, in at most 6 words'], [['photos', 'who stands against whom, both named']], ['bars', 'who is ahead, and by how much'], ['number', 'the difference in one number'], [['page', 'what the one of them says about itself, told in your words'], ['turned', 'three things that look equal and are not']], ['gate', 'for whom the one is the right choice, and for whom the other']),
    d('Before and after', 'a mess, then rows', 'tint', 'friendly', ['order', 'how it was before, and how it is now'], [['photos', 'who stands against whom, or before and after, each named'], ['turned', 'three things that changed: what each was, and what it is now']], ['bars', 'the change in numbers'], [['page', 'the sentence that proves it, told in your words']], ['stairs', 'how one gets there, step by step'], CORE),
  ],
  numbers: [
    d('The big one', 'one number on flip cards, before anything else', 'night', 'loud', ['number', 'the largest number, and that it is real'], [['symbol', 'whose number this is, with the name in it']], ['bars', 'how it got there'], [['page', 'the report in which it stands, told in your words'], ['grow', 'what stands behind the number: people, places, things']], [['photos', 'what stands behind the number: people, places, things'], ['cards', 'three reasons, named one after the other']], ['words', 'what it means, in at most 6 words']),
    d('The year', 'the shadow of a sundial goes round once', 'paper', 'classic', ['time', 'that a year has gone by'], [['symbol', 'whose year this was, with the name in it']], ['number', 'the number of the year'], ['timeline', 'the months that counted', 3], [['page', 'the report in which it stands, told in your words'], ['bars', 'this year next to the years before']], ['words', 'what comes next, in at most 6 words']),
    d('One of many', 'a crowd, and one of them is different', 'tint', 'modern', ['crowd', 'who one of these many people is'], [['symbol', 'whose people they are, with the name in it']], ['number', 'how many there are'], [['photos', 'where this happens, and what one sees there'], ['bars', 'how the number changed']], [['page', 'the report in which it stands, told in your words'], ['stairs', 'what has to happen now, step by step']], CORE),
  ],
  invite: [
    d('Doors open', 'a wall opens and the light comes in', 'night', 'loud', ['gate', 'that something opens, and when'], [NAMED, ['words', 'what it is, in at most 6 words']], [['photos', 'what one sees there'], ['page', 'what its own page promises, told in your words']], ['cards', 'three things that happen there, named one after the other'], ['number', 'the date or the time, as a number'], ['crowd', 'that one is missing: the person who watches']),
    d('The day', 'a sundial goes round, and the day has its stations', 'paper', 'friendly', ['time', 'that one day will be different'], [['symbol', 'a sentence with the name of the event'], ['wave', 'a sentence with the name of the event']], [['photos', 'what one sees there'], ['page', 'what its own page promises, told in your words']], ['timeline', 'the hours of the day and what happens', 3, 'the hour, like 7 am'], ['cards', 'who will be there, or what one takes home'], ['words', 'the invitation in at most 6 words']),
    d('One of us', 'all look at the one who comes', 'tint', 'classic', ['crowd', 'for whom this is made'], [NAMED, ['bridge', 'where one stands today, and where one will stand after it']], [['photos', 'what one sees there'], ['page', 'what its own page promises, told in your words']], ['cards', 'three things that happen there, named one after the other'], ['number', 'the date or the time, as a number'], ['words', 'the invitation in at most 6 words']),
  ],
  portrait: [
    d('The name', 'a name rises out of a sea of pins', 'paper', 'classic', [NAMED, WAVE], [['photos', 'who that is, and what one sees in this face or this place']], ['timeline', 'the first stations of this life'], ['timeline', 'the next stations'], [['page', 'what was written about it, told in your words'], ['number', 'the number for which everybody knows this name']], ['words', 'what remains, in at most 6 words']),
    d('The one', 'all do the same, one does not', 'night', 'modern', ['crowd', 'what all the others did, and what this one did instead'], [NAMED, ['photos', 'who that is, and what one sees in this face or this place'], CORE], ['timeline', 'the stations, named one after the other', 3], [['photos', 'what one sees in these pictures'], ['bars', 'what grew out of it']], [['page', 'what was written about it, told in your words'], CORE], ['gate', 'what this one opened for all the others']),
    d('The way', 'the long way through a maze', 'tint', 'friendly', ['maze', 'how long the way was, and that it went straight one day'], [NAMED, ['photos', 'who that is, and what one sees in this face or this place'], ['stairs', 'the steps, each one named']], [['photos', 'what one sees in these pictures']], ['cards', 'three things that nobody expects'], [['page', 'what was written about it, told in your words'], ['number', 'the number that surprises']], ['words', 'what remains, in at most 6 words']),
  ],
  idea: [
    d('Still', 'huge letters, then the shadow of a sundial', 'paper', 'classic', ['words', 'the first sentence, at most 6 words'], ['time', 'what goes by while nobody looks'], ['maze', 'what one looks for, and that it was near all the time'], ['words', 'the turn, in at most 6 words'], ['gate', 'what opens in the end']),
    d('Against the stream', 'all turn the same way, one does not', 'night', 'loud', ['crowd', 'what everybody does, and that one does not'], ['words', 'what this one thinks, in at most 6 words'], ['stairs', 'how it goes on, step by step', 3], ['grow', 'how one becomes many'], ['words', 'the last sentence, at most 6 words']),
    d('Out of the noise', 'a mess finds its order, and one word remains', 'tint', 'friendly', ['order', 'how loud everything is, and what happens when it becomes quiet'], ['wave', 'a sentence with the one word that remains'], ['bridge', 'from where to where this word leads'], ['cards', 'three small things that belong to it'], ['words', 'the last sentence, at most 6 words']),
  ],
};

const told = (p) => `${p.title} ${p.what ?? ''}`, YEAR = /\b(1[5-9]\d\d|20\d\d)\b/;
/** The year that a picture tells of: the one that stands with it, or the one in which it was taken. */
export const year = (p) => +(YEAR.exec(told(p))?.[0] ?? p.year ?? 9999);
/** The scenes of a direction with the real things of this film in their places. `most`: so many scenes at the most. */
export const board = (dir, taken, most = 9) => {
  const t = { pages: [], pictures: [], ...taken }, seen = new Set(), left = { symbol: t.symbol ? 1 : 0, page: t.pages.length, photos: t.pictures.length ? 1 : 0 }, twice = { timeline: 3, words: 2 };
  let lines = dir.lines.flatMap((any, i) => { const x = any.find(([k]) => (k in left ? left[k] > 0 : [...seen].filter((y) => y.startsWith(`${k} `)).length < (twice[k] ?? 1))); if (!x) return []; const [k, ...a] = x; seen.add(`${k} ${i}`); if (k in left) left[k]--; return [{ ...L[k](...a), real: k in left }]; });
  // a short film keeps its beginning, its end and what is real; the symbol can go first, it is the last picture anyway
  for (let i = lines.length - 2; i > 0 && lines.length > most; i--) if (!lines[i].real) lines.splice(i, 1);
  for (const k of [...(t.logo ? ['symbol'] : []), 'page']) { const i = lines.findIndex((l) => l.do === k); if (i > 0 && lines.length > most) lines.splice(i, 1); } while (lines.length > most) lines.splice(lines.length - 2, 1);
  const roads = lines.filter((l) => l.do === 'timeline').flatMap((l) => l.items), wall = lines.find((l) => l.do === 'photos'), hung = wall ? t.pictures.slice(0, roads.length && t.pictures.length > 2 ? 2 : 3) : [], rest = t.pictures.filter((p) => !hung.includes(p)).sort((a, b) => year(a) - year(b)).slice(0, roads.length), pages = [...t.pages];
  rest.forEach((p, i) => { const q = roads[Math.floor((i * roads.length) / rest.length)]; q.image = p.file; });
  return lines.map(({ real, ...l }) => (l.do === 'symbol' ? { do: l.do, image: t.symbol.file, ...l } : l.do === 'page' ? { do: l.do, image: pages.shift().file, ...l } : l.do === 'photos' ? { ...l, items: hung.map((p) => ({ image: p.file, name: p.sign ? p.title.replace(/\s*\(.*\)/, '') : 'TODO what one sees, 1 to 3 words' })) } : l));
};
/** The length that a wish asks for, in seconds, or 0. */
export const long = (wish) => {
  const n = '(\\d+|half a|a|one|two|three)', u = '(seconds?|secs?|s|minutes?|mins?)\\b', film = '(video|film|clip|reel|trailer|teaser|spot|ad|short|long|story)\\b', about = '(?:(?:about|around|only|just|max\\.?|maximum|at most|not more than)\\s+)?', most = '(?:\\s+(?:max|maximum|at most|long))?';
  const m = [`\\b${n}[ -]?${u}[^.!?\\n]{0,24}\\b${film}`, `\\b${film}[^.!?\\n]{0,40}?\\b(?<!the )${n}[ -]?${u}(?=\\s*($|[.,;!?)\\n]|(long|about|of|for|and|with|on)\\b))`, `(?:^|[.,;!?\\n])\\s*${about}${n}[ -]?${u}${most}[.! ]*$`, `^\\s*${about}${n}[ -]?${u}${most}(?=\\s*[.,:;])`].map((r) => new RegExp(r, 'i').exec(wish.trim())).find(Boolean); if (!m) return 0; // the last two: a length that stands alone, at the end or at the beginning of a wish
  const at = m.findIndex((x, i) => i && /^(\d+|half a|a|one|two|three)$/i.test(x ?? '') && /^(s|secs?|seconds?|mins?|minutes?)$/i.test(m[i + 1] ?? '')), x = m[at], v = { 'half a': 0.5, a: 1, one: 1, two: 2, three: 3 }[x.toLowerCase()] ?? +x; return Math.round(v * (/^m/i.test(m[at + 1]) ? 60 : 1));
};
/** So many scenes fit into it: the last picture takes about 10 seconds, a scene between 6 and 7. */
export const fits = (wish) => { const s = long(wish); return s ? Math.min(9, Math.max(3, Math.round((s - 10) / 6.6))) : 9; };
