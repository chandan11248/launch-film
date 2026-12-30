// Pages of the web as plain text, and the passage in them that proves a fact.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

/** The one name with which this kit introduces itself everywhere. Whoever refuses it is left alone: no page is asked again under another name. */
export const AGENT = 'launch-film-kit/1.0', get = (url, more = {}) => fetch(url, { signal: AbortSignal.timeout(20000), redirect: 'follow', ...more, headers: { 'user-agent': AGENT, 'accept-language': 'en', ...more.headers } });
const ENTITY = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', middot: '·' };
export const plain = (html) => html.replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<sup\b[^>]*class="[^"]*reference[\s\S]*?<\/sup>/gi, '').replace(/<\/?(p|div|li|tr|h\d|br|section|article|table|ul|ol|header|footer|dt|dd|blockquote)\b[^>]*>/gi, '\n').replace(/<\/(td|th)>/gi, '  ').replace(/<[^>]+>/g, '')
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&(\w+);/g, (m, n) => ENTITY[n] ?? m).replace(/[ \t\u00a0\u202f]+/g, ' ').replace(/ ?\n[ \n]*/g, '\n').trim();
/** The text of a page: { text } or { wrong }. Every page is fetched once. */
export const read = async (url) => {
  const file = `data/pages/${createHash('sha256').update(url).digest('hex').slice(0, 16)}.txt`; if (existsSync(file)) return { text: readFileSync(file, 'utf8') };
  let r; try { r = await get(url); } catch (e) { return { wrong: e.name === 'TimeoutError' ? 'the page did not answer within 20 seconds' : `the page cannot be reached (${e.cause?.code ?? e.message})` }; }
  if (!r.ok) return { wrong: r.status === 404 || r.status === 410 ? 'this page does not exist' : `the page does not let programs read it (answer ${r.status})` }; const kind = r.headers.get('content-type') ?? ''; if (!/text|html|json|xml/.test(kind)) return { wrong: `this is no page with text (${kind || 'unknown kind'})` };
  const text = plain(await r.text()); if (text.length < 300) return { wrong: 'the page has no text without a browser' }; mkdirSync('data/pages', { recursive: true }); writeFileSync(file, text); return { text };
};

const SCALE = { k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, b: 1e9, bn: 1e9, billion: 1e9, trillion: 1e12 }, SMALL = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], MONTH = 'january february march april may june july august september october november december'.split(' ');
/** All numbers of a text with their places: "200K", "200,000" and "200 thousand" are the same one. */
export const numbers = (s) => { const out = [...s.matchAll(/(\d[\d,]*(?:\.\d+)?)(?:[ -]?(thousand|million|billion|trillion|bn|mn|[kmb])\b)?/gi)].flatMap((m) => { const v = +m[1].replace(/,/g, ''), at = m.index, k = SCALE[m[2]?.toLowerCase()]; return k ? [{ v: Math.round(v * k), at }, { v, at }] : [{ v, at }]; }); for (const m of s.matchAll(/\b[a-z]+\b/gi)) { const i = SMALL.indexOf(m[0].toLowerCase()); if (i >= 0) out.push({ v: i, at: m.index }); } return out; };
const UNITS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' '), BIG = { hundred: 100, thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 };
/** Numbers that are spoken: "two hundred thousand", "twenty twenty-three", "one point five million", "a hundred". */
export const spoken = (s) => {
  const t = [...s.matchAll(/[a-z]+|[,.;:!?]/gi)].map((m) => ({ w: m[0].toLowerCase(), at: m.index, end: m.index + m[0].length })), unit = (i) => UNITS.indexOf(t[i]?.w), ten = (i) => TENS.indexOf(t[i]?.w), big = (i) => BIG[t[i]?.w], out = [];
  const two = (i) => (ten(i) >= 0 ? (unit(i + 1) > 0 && unit(i + 1) < 10 ? [20 + ten(i) * 10 + unit(i + 1), i + 2] : [20 + ten(i) * 10, i + 1]) : unit(i) >= 0 ? [unit(i), i + 1] : null); // one group below a hundred, and where it ends
  for (let i = 0; i < t.length; ) {
    let g = two(i), j = i, sum = 0, now = 0; if (!g && !(/^an?$/.test(t[i].w) && big(i + 1))) { i++; continue; } if (!g) g = [1, i + 1];
    if (g[0] >= 10 && g[0] < 100) { const oh = t[g[1]]?.w === 'oh' && unit(g[1] + 1) > 0 ? [unit(g[1] + 1), g[1] + 2] : null, h = oh ?? two(g[1]); if (h && (oh || h[0] >= 10)) { out.push({ v: g[0] * 100 + h[0], year: true, text: s.slice(t[i].at, t[h[1] - 1].end) }); i = h[1]; continue; } } // twenty | twenty-three, nineteen | oh | three
    [now, j] = g; for (;;) {
      if (t[j]?.w === 'point' && unit(j + 1) >= 0) { let k = j + 1, f = ''; while (unit(k) >= 0 && unit(k) < 10) f += unit(k++); now += +`0.${f}`; j = k; } const b = big(j); if (b) { if (b === 100) now *= 100; else { sum += now * b; now = 0; } j++; } const k = t[j]?.w === 'and' ? j + 1 : j, more = (b || k === j) && t[j - 1] && big(j - 1) ? two(k) : null; if (more) { now += more[0]; j = more[1]; } else if (!big(j)) break; }
    const v = Math.round((sum + now) * 1000) / 1000; out.push({ v, year: v > 1499 && v < 2101 && Number.isInteger(v), text: s.slice(t[i].at, t[j - 1].end) }); i = j;
  } return out;
};
/** Looks for a claim on a page: { missing: [...] } or { proof: 'the passage' }. */
export const prove = (claim, text) => {
  const want = [...new Map(numbers(claim.replace(/\b[A-Za-z]*-?\d+[a-z]*\b(?=[^\s]*[A-Z])/g, (m) => m)).filter((n) => /\d/.test(claim[n.at])).map((n) => [n.v, claim.slice(n.at).match(/^[\d,.]*\d/)?.[0] ?? `${n.v}`])).entries()], there = numbers(text), low = text.toLowerCase();
  const months = MONTH.filter((m) => new RegExp(`\\b${m}\\b`, 'i').test(claim) && (m !== 'may' || /\bMay\b/.test(claim))), missing = [...want.filter(([v], i) => !there.some((x) => x.v === v) && !want.some(([u, s], j) => j !== i && s === want[i][1] && there.some((x) => x.v === u))).map(([, s]) => s), ...months.filter((m) => !low.includes(m) && !low.includes(m.slice(0, 3))).map((m) => m[0].toUpperCase() + m.slice(1))]; if (missing.length) return { missing: [...new Set(missing)] };
  const words = [...new Set(claim.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}.'-]*/gu) ?? [])].filter((w) => w.length > 3 || /\d/.test(w)), spots = want.length ? there.filter((x) => want.some(([v]) => v === x.v)).map((x) => x.at) : words.flatMap((w) => { const i = low.indexOf(w); return i < 0 ? [] : [i]; }); let best = { n: 0, at: -1 };
  for (const at of spots.slice(0, 4000)) { const part = low.slice(Math.max(0, at - 160), at + 200), n = words.filter((w) => part.includes(w)).length; if (n > best.n) best = { n, at }; } if (best.at < 0 || best.n < Math.min(2, words.length)) return { missing: ['the words of this fact'] };
  return { proof: text.slice(Math.max(0, best.at - 130), best.at + 170).replace(/\s+/g, ' ').trim() };
};
