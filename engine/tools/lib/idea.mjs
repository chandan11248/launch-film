// idea.txt: what the film is, in eight short answers, and facts.txt: what is true about it, each with the page that says so.
import { KINDS } from './kinds.mjs';
import { numbers, prove, read, spoken } from './web.mjs';

export const EIGHT = [
  ['Kind', `one word: ${Object.keys(KINDS).join(', ')}`], ['Viewer', 'who watches it, and what do they know about it already?'], ['Thought', 'the one sentence that stays in their head afterwards, at most 14 words'], ['Surprise', 'what do they not expect? A contrast works best: everybody thinks ..., but ...'],
  ['Colour', 'the one colour of the film as #rrggbb, and why. A brand has its own colour: npm run colour -- "https://its-website.com" finds it'], ['Name', 'what stands large on the last picture, 1 to 3 words'], ['Last line', 'the small line below the name: a web address, a place and a date, or a few words like "A story about going"'], ['Owner', 'whom does the subject belong to? "the person" when it is their own, "nobody" for a general subject, or the name of the company, for example "Google"'],
];
const count = (s) => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu) ?? []).length;
/** The answers by name, and what is wrong with them in plain words. */
export const idea = (text) => {
  const v = {}, wrong = []; EIGHT.forEach(([name, ask], i) => {
    const a = (new RegExp(`^\\W*${i + 1}[.):]\\s*(.*)$`, 'm').exec(text)?.[1] ?? '').replace(new RegExp(`^\\W*${name}\\W*?:\\**\\s*`, 'i'), '').replace(/^["“](.*)["”]$/, '$1').trim(), n = count(a), k = name.toLowerCase().replace(' ', '_'); v[k] = a; const no = (s) => wrong.push(`Answer ${i + 1} (${name}) ${s}`);
    if (!a) no(`is missing: ${ask}`); else if (k === 'kind') { const w = Object.keys(KINDS).find((x) => new RegExp(`\\b${x}\\b`, 'i').test(a)); if (w) v.kind = w; else no(`is "${a}". It must be ${ask}`); } else if (k === 'thought' && (n < 3 || n > 16)) no(`has ${n} words. It must be ${ask}`); else if ((k === 'viewer' || k === 'surprise') && n < 4) no(`is too short: ${ask}`);
    else if (k === 'colour') { const h = /#[0-9a-f]{6}\b/i.exec(a)?.[0]; if (h) v.colour = h.toLowerCase(); else no('has no colour in the form #rrggbb, for example #d97757'); } else if (k === 'name' && (n > 4 || a.length > 24)) no(`"${a}" is too long for the last picture: 1 to 3 words`); else if (k === 'last_line' && a.length > 60) no('is too long: at most 60 letters');
  }); return { v, wrong };
};

/** So many facts a film of this kind needs before it can be written. */
export const LEAST = { story: 0, launch: 3, history: 6, explain: 3, compare: 3, numbers: 3, invite: 1, portrait: 5, idea: 0 };
const TOLD = /^(told by the person|the person)\b/i;
export const facts = (text) => text.split('\n').flatMap((l) => { const m = /^\W*(\d+)[.):]\s*(.+?)\s*\|\s*(\S.*)$/.exec(l); return m ? [{ n: +m[1], claim: m[2].trim(), source: m[3].trim().replace(/^<|>$/g, '') }] : []; });
/** Every fact is looked up on its page. Prints the passage that proves it, so that anybody can compare. */
export const proven = async (text, kind, wish = '') => {
  const all = facts(text), wrong = [], shown = [], lost = text.split('\n').filter((l) => /^\W*\d+[.):]/.test(l) && !l.includes('|')); for (const l of lost) wrong.push(`"${l.trim().slice(0, 90)}" has no source. Write it as: number. fact | address of the page`);
  if (all.length < LEAST[kind]) wrong.push(`There ${all.length === 1 ? 'is 1 fact' : `are ${all.length} facts`}, and a film of this kind (${kind}) needs at least ${LEAST[kind]}`);
  for (const f of all) {
    if (count(f.claim) < 3) { wrong.push(`Fact ${f.n} "${f.claim}" is no sentence`); continue; } if (TOLD.test(f.source)) { const told = [...numbers(wish), ...spoken(wish)].map((x) => x.v), new_ = numbers(f.claim).filter((x) => /\d/.test(f.claim[x.at]) && !told.includes(x.v)).map((x) => f.claim.slice(x.at).match(/^[\d,.]*\d/)[0]); if (new_.length) { wrong.push(`Fact ${f.n} "${f.claim}"\n     The person did not say ${new_.join(', ')}: it does not stand in wish.txt.\n     FIX: if they told you, write their words into wish.txt, below the wish. If not, take the page where it stands, or leave the number out. Never invent one`); continue; } shown.push(`${f.n}. ${f.claim}\n     told by the person`); continue; } if (!/^https?:\/\/\S+$/.test(f.source)) { wrong.push(`Fact ${f.n}: "${f.source}" is no address of a page. It begins with https://`); continue; }
    const { text: page, wrong: why } = await read(f.source); if (why) { wrong.push(`Fact ${f.n}: ${why}: ${f.source}\n     FIX: take another page that says the same, for example one from npm run find -- "words"`); continue; }
    const { missing, proof } = prove(f.claim, page); if (missing) wrong.push(`Fact ${f.n} "${f.claim}"\n     This page does not say so. Not found on it: ${missing.join(', ')}   (${f.source})\n     FIX: npm run read -- "${f.source}" "${(f.claim.match(/\p{Lu}[\p{L}\p{N}]+/u)?.[0] ?? f.claim.split(' ')[0])}" shows what it says about it. Correct the fact, or take the page that says it`); else shown.push(`${f.n}. ${f.claim}\n     the page: "... ${proof} ..."`);
  } return { all, wrong, shown };
};
