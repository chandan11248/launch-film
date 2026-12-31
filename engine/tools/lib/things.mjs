// The real things a film is about: its symbol, the pages on which it was announced, and pictures of it. What was found stands
// in data/things.json, what was chosen in photos/, together with photos/credits.txt, which says whom to thank.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { headless } from './browser.mjs';
import { article, Busy, category, files, known, load, pictures, thanks, usable } from './commons.mjs';
import { facts, idea } from './idea.mjs';
import { json } from './key.mjs';
import { rows } from './rows.mjs';
import { photograph } from './webpage.mjs';

export const LIST = 'data/things.json', things = () => json(LIST), keep = (t) => { mkdirSync('data', { recursive: true }); writeFileSync(LIST, JSON.stringify(t, null, 1)); };
const text = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : ''), DULL = /^(about|after|again|also|because|been|before|being|between|could|does|each|every|everybody|film|first|from|have|here|into|just|like|make|made|many|more|most|much|nobody|only|other|over|people|same|some|such|than|that|their|them|then|there|these|they|thing|think|this|those|through|time|until|very|video|were|what|when|where|which|while|with|without|would|year|years|your)$/;
const core = (s) => [...new Set((s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((w) => (w.length > 3 && !DULL.test(w)) || /^\d{4}$/.test(w)))], share = (a, b) => { const v = new Set(core(b)); return core(a).filter((w) => v.has(w)).length; };
const bare = (s) => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), host = (u) => new URL(u).hostname.replace(/^www\./, ''), wiki = (u) => /^https?:\/\/en\.(m\.)?wikipedia\.org\/wiki\//.test(u);
export const own = (owner = '') => /^(the person|own|mine|me|us|our)\b/i.test(owner);

/** The pictures of one article that can stand in a film, the ones that fit this film best first. */
const fitting = async (a, about, told, first) => {
  const list = await pictures(a.title), all = await files([...(first ? [first] : []), ...list.map((x) => x.title)]), below = new Map(list.map((x) => [x.title.replace(/^File:/, ''), x.below]));
  return all.map((f, i) => ({ ...f, what: below.get(f.title) || f.what || '', of: a.title, n: i })).filter((f) => usable(f) || mark(f)).map((f) => { const s = `${f.title} ${f.what}`, hit = told.map((x) => [x.n, share(x.claim, s)]).filter(([, k]) => k > 1).sort((x, y) => y[1] - x[1]).slice(0, 2).map(([n]) => n); return { ...f, sign: mark(f), facts: hit, fits: share(s, about) + hit.length + (f.n < 2 ? 2 : 0) - f.n * 0.04 - (f.free < 2 ? 3 : 0) }; });
};
/** An old or a second symbol of the thing: shown on white, like a picture. */
const mark = (f) => f.free === 2 && /logo|wordmark|icon|badge|emblem/i.test(f.title) && /svg|png/.test(f.mime) && !/commons|wiki(data|quote|source|news|media)|symbol|flag|map|increase|decrease/i.test(f.title) && f.w / f.h < 8;

/** Looks for everything. `tell` says what is being looked at. */
export const gather = async (tell, more) => {
  const { v } = idea(text('idea.txt')), told = facts(text('facts.txt')), wish = text('wish.txt'), about = [wish, v.name, v.thought, v.surprise, ...told.map((f) => f.claim)].join(' '), was = more ? things() : null, notes = [], count = new Map(); for (const f of told) if (/^https?:/.test(f.source)) count.set(f.source.replace(/#.*$/, ''), [...(count.get(f.source.replace(/#.*$/, '')) ?? []), f.n]);
  const cited = [...count].sort((a, b) => b[1].length - a[1].length), out = { main: was?.main ?? null, symbols: was?.symbols ?? [], pages: was?.pages ?? [], pictures: [], mine: was?.mine ?? [], notes };
  const net = async (f, or) => { try { return await f(); } catch (e) { notes.push(e instanceof Busy ? 'Wikimedia was busy, so something may be missing: npm run things -- again' : e.message); return or; } };
  // which articles is the film about? Those the facts were taken from; without them the name is looked up
  let arts = []; if (more) arts = [await net(() => article(more), null)].filter(Boolean); else {
    for (const [u] of cited.filter(([u]) => wiki(u)).slice(0, 4)) { const a = await net(() => article(u), null); if (a && !arts.some((x) => x.title === a.title)) arts.push(a); }
    const theirs = own(v.owner) || /^(nobody|none|no one)/i.test(v.owner ?? '') ? '' : v.owner, fits = (a) => !!a && ` ${bare(a.title)} `.includes(` ${bare(v.name).split(' ')[0]} `);
    if (!arts.some(fits) && v.name && !own(v.owner)) { tell(`looking up "${v.name}"`); const a = await net(() => article(`${v.name}${theirs && !v.name.toLowerCase().includes(theirs.toLowerCase()) ? ` ${theirs}` : ''}`), null); if (fits(a) && share(a.title, about)) arts.push(a); }
    arts.sort((a, b) => fits(b) - fits(a)); }
  if (more && !arts.length) return { ...was, notes: [...notes, `Wikipedia has no article "${more}"`] };
  // the pages of the facts are photographed meanwhile: there it stands
  mkdirSync('data/found', { recursive: true }); let made = 0; const photos = async (list) => { if (!list.length) return; const shots = await photograph(list.map((x) => ({ url: x.url, file: `data/found/page-${++made}.jpg` })), (u) => tell(`the page ${host(u)}`)).catch((e) => { notes.push(`no page could be photographed: ${e.message.split('\n')[0]}`); return []; }); shots.forEach((s, i) => { if (s.wrong) notes.push(`${host(s.url)} cannot be photographed: ${s.wrong}`); else out.pages.push({ ...list[i], ...s }); }); };
  const pages = more ? null : photos(cited.filter(([u]) => !wiki(u)).slice(0, 4).map(([url, n]) => ({ url, facts: n })));
  // the symbol of the thing itself, or of the ones who make it, and the pictures
  const fits = (a) => ` ${bare(a.title)} `.includes(` ${bare(v.name ?? '').split(' ')[0]} `), compact = (f) => f.w / f.h <= 1.7;
  for (const [i, a] of arts.entries()) {
    tell(`Wikipedia: ${a.title}`); const k = await net(() => known(a.id), {}); let from = k, whose = a.title; if (!i && !more) out.main = { title: a.title, what: k.what, site: k.site, person: !!k.person }; else if (!more && !out.main.site && fits(a)) out.main.site = k.site;
    if (!more && !k.person && v.kind !== 'invite' && (!i || v.kind === 'compare' || (fits(a) && !out.symbols.some(compact)))) { let list = [...(k.signs ?? []), ...(k.logos ?? [])]; if (!list.length && k.maker && !out.symbols.length) { from = await net(() => known(k.maker), {}); list = [...(from.signs ?? []), ...(from.logos ?? [])]; whose = v.owner || 'the maker'; }
      const good = (await net(() => files(list), [])).filter((f) => f.free === 2 && f.common && (/svg/.test(f.mime) || f.w >= 400) && !out.symbols.some((x) => x.title === f.title)); out.symbols.push(...good.slice(0, 3).map((f) => ({ ...f, of: a.title, whose, other: i > 0 && v.kind === 'compare' }))); }
    const list = await net(() => fitting(a, about, told, k.image), []), used = new Set([...out.symbols, ...out.pictures, ...(was?.pictures ?? [])].map((x) => x.title)); out.pictures.push(...list.filter((f) => !used.has(f.title)).map((f) => ({ ...f, fits: f.fits - i })));
    if (k.category && (!i || fits(a) || v.kind === 'compare') && out.pictures.filter((f) => !f.sign && f.free === 2).length < 6) { const seen = new Set([...used, ...out.pictures.map((x) => x.title)]); for (const f of (await net(() => category(k.category), [])).filter((x) => usable(x) && !seen.has(x.title))) { const s = `${f.title} ${f.what}`; out.pictures.push({ ...f, of: a.title, sign: false, facts: told.filter((x) => share(x.claim, s) > 2).slice(0, 2).map((x) => x.n), fits: share(s, about) - 1 - i - (f.free < 2 ? 3 : 0) }); } }
  }
  // Wikidata names no symbol: then the one that stands in the article
  if (!more && v.kind !== 'invite') for (const [i, a] of arts.entries()) { if (out.main?.person || (i && v.kind !== 'compare') || out.symbols.some((x) => x.of === a.title)) continue; const k = out.pictures.findIndex((f) => f.sign && f.of === a.title && f.common && ` ${bare(f.title)} `.includes(` ${bare(a.title).split(' ')[0]} `)); if (k >= 0) { const [f] = out.pictures.splice(k, 1); out.symbols.push({ ...f, sign: false, whose: a.title, other: i > 0 }); } }
  const plenty = out.pictures.filter((f) => f.free === 2 && !f.sign).length > 3; out.pictures = [...out.pictures.filter((f) => !f.sign && !(plenty && f.free < 2)).sort((a, b) => b.fits - a.fits).slice(0, 9), ...out.pictures.filter((f) => f.sign).sort((a, b) => b.fits - a.fits).slice(0, 3)]; if (more) out.pictures = [...(was?.pictures ?? []), ...out.pictures.slice(0, 8)];
  await pages; const home = out.main?.site; if (!more && home && !cited.some(([u]) => u.replace(/\/$/, '') === home.replace(/\/$/, ''))) await photos([{ url: home, facts: [], home: true }]);
  // pictures of the person's own, beside the folder of the film
  if (!more) { const low = wish.toLowerCase(), here = readdirSync('..').filter((f) => /\.(jpe?g|png|webp|svg)$/i.test(f) && !f.startsWith('.')).map((f) => ({ f, at: statSync(join('..', f)).mtimeMs })).sort((a, b) => b.at - a.at), named = here.filter((x) => low.includes(x.f.toLowerCase())); out.mine = (named.length ? named : own(v.owner) ? here.slice(0, 8) : []).map((x) => ({ file: join('..', x.f), title: x.f, named: low.includes(x.f.toLowerCase()) })); }
  return out;
};
/** Everything that can be chosen, with one number each. */
export const offer = (t) => [...t.symbols.map((x) => ({ is: 'symbol', x })), ...t.mine.map((x) => ({ is: 'own', x })), ...t.pages.map((x) => ({ is: 'page', x })), ...t.pictures.map((x) => ({ is: x.sign ? 'old symbol' : 'picture', x }))].map((o, i) => ({ ...o, n: i + 1 }));
const wideAs = (x) => { const k = x.w / x.h; return k > 1.7 ? `${k.toFixed(1)} times as wide as high` : k < 0.75 ? 'upright' : 'about as wide as high'; }, clean = (s) => s.replace(/\.\w{3,4}$/, '').replace(/[_-]+/g, ' ').trim();
export const describe = ({ is, x, n }) => { const no = `${n}.`.padEnd(4), f = x.facts?.length ? `. It goes with fact ${x.facts.slice(0, 3).join(', ')}${x.facts.length > 3 ? ` and ${x.facts.length - 3} more` : ''}` : '';
  if (is === 'symbol') return `${no}THE SYMBOL of ${x.whose}: ${clean(x.title)}, ${wideAs(x)}, ${x.licence.toLowerCase()}`; if (is === 'own') return `${no}FROM THE PERSON: ${x.title}${x.named ? ' (it is named in the wish)' : ''}`;
  if (is === 'page') return `${no}THE PAGE ${host(x.url)}: "${x.head ?? x.title}"${f}${x.home ? '. The website as it looks today' : ''}`; return `${no}${is === 'old symbol' ? 'A SYMBOL' : 'A PICTURE'}: ${clean(x.title)}${x.what && bare(x.what) !== bare(clean(x.title)) ? `\n      ${x.what.slice(0, 150)}` : ''}\n      ${is === 'old symbol' ? '' : `${wideAs(x)}, `}${x.licence}${x.free < 2 ? ' (asks that it is shown whole and unchanged: in "photos" or "timeline")' : ''}${x.living ? '. A living person: only in a film about them, and never as if they recommended something' : ''}${f}`; };

/** All candidates on one sheet with their numbers, for everybody who can see. */
export const sheet = async (list) => {
  const small = new Map((await files(list.filter((o) => o.x.url && o.is !== 'page').map((o) => o.x.title), 500).catch(() => [])).map((f) => [f.title, f.small])), pics = await Promise.all(list.map(async (o) => { const b = o.is === 'page' ? readFileSync(o.x.file) : o.is === 'own' ? readFileSync(o.x.file) : small.get(o.x.title) ? await load(small.get(o.x.title)).catch(() => null) : null; return b ? `data:${type(b)};base64,${b.toString('base64')}` : ''; }));
  const b = await headless(), p = await b.newPage({ viewport: { width: 1600, height: 900 } }); await p.setContent(`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'"><body style="margin:0;padding:18px;background:#dcdad3;display:grid;grid-template-columns:repeat(4,1fr);align-content:start;gap:16px;font:600 26px sans-serif">${list.map((o, i) => `<div style="position:relative;height:250px;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden"><img src="${pics[i]}" style="max-width:94%;max-height:236px;object-fit:contain"><b style="position:absolute;left:0;top:0;background:#141413;color:#fff;padding:5px 13px">${o.n}</b></div>`).join('')}</body>`);
  await p.waitForTimeout(400); await p.locator('body').screenshot({ path: 'data/found/choice.jpg', type: 'jpeg', quality: 85 }); await b.close(); return 'data/found/choice.jpg';
};
const type = (b) => (b[0] === 0xff && b[1] === 0xd8 ? 'image/jpeg' : b[0] === 0x89 && b[1] === 0x50 ? 'image/png' : b.subarray(8, 12).toString() === 'WEBP' ? 'image/webp' : /^\s*(<\?xml|<!--|<!DOCTYPE|<svg)/i.test(b.subarray(0, 300).toString()) ? 'image/svg+xml' : null), END = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/svg+xml': 'svg' };
const slug = (s) => clean(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 34).replace(/-$/, '') || 'picture', free = (name, end) => { let f = `photos/${name}.${end}`; for (let i = 2; existsSync(f); i++) f = `photos/${name}-${i}.${end}`; return f; };
/** Whom to thank, one line for each file. */
export const credit = (file, line) => { const f = 'photos/credits.txt', all = text(f).split('\n').filter((l) => l.trim() && !l.startsWith(`${file}: `)); mkdirSync('photos', { recursive: true }); writeFileSync(f, `${[...all, `${file}: ${line}`].join('\n')}\n`); };
/** Fetches one candidate into photos/. */
export const fetched = async ({ is, x }) => {
  mkdirSync('photos', { recursive: true }); if (is === 'own') { const to = free(slug(x.title), extname(x.title).slice(1).toLowerCase()); copyFileSync(x.file, to); return { file: to, title: clean(x.title), own: true }; }
  if (is === 'page') { const to = free(`page-${slug(host(x.url).replace(/\.\w+$/, ''))}`, 'jpg'); copyFileSync(x.file, to); writeFileSync(to.replace(/\.jpg$/, '.json'), JSON.stringify({ url: x.url, head: x.head, words: x.words })); credit(to, `the page "${x.title}" of ${host(x.url)}, photographed on ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}, ${x.url}. It belongs to its owner and is shown as the source of what the film says`); return { file: to, title: x.head ?? x.title, host: host(x.url), url: x.url }; }
  const vector = /svg/.test(x.mime), b = await load(is === 'symbol' && vector ? x.url : x.small), t = b && type(b); if (!t) return null; const raw = free(is === 'symbol' ? (x.w / x.h > 1.7 ? 'logo' : 'symbol') : slug(x.title), END[t]); writeFileSync(raw, b); let file = raw;
  if (is === 'old symbol') { file = free(`${slug(x.title)}-card`, 'jpg'); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', resolve(raw), '-filter_complex', 'color=white:s=1500x1000[w];[0]scale=1040:600:force_original_aspect_ratio=decrease:flags=lanczos,format=rgba[a];[w][a]overlay=(W-w)/2:(H-h)/2:format=auto', '-frames:v', '1', '-q:v', '2', file], { stdio: 'ignore' }); }
  credit(file, thanks(x)); return { file, title: clean(x.title), what: x.what, year: x.year, aspect: x.w / x.h, ...(x.free < 2 ? { whole: true } : {}), ...(/^(cc[ -]by|attribution|ogl|kogl)/i.test(x.licence) ? { thanks: `${x.by.length > 40 ? `${x.by.slice(0, 38).replace(/[\s,;:(]+\S*$/, '')} …` : x.by} (${x.licence})` } : {}), ...(is === 'symbol' ? { whose: x.whose, other: x.other, trademark: x.trademark } : {}) };
};
/** How to choose, for whoever stands before the list. */
export const CHOOSE = ['The symbol comes by itself. Choose 2 to 5 more by their numbers: one page on which the most important thing was announced, and pictures of what your facts tell.', 'Read what stands below a picture: it has to show what the film will say. Of two that show the same take one. For a history take different years, for a person at least one portrait.', 'If something important is missing: npm run things -- of "the name of its Wikipedia article". If the film is better without real pictures: npm run things -- none "why"'];
/** What was fetched, file by file and in words: for whoever writes the film and cannot see it. */
export const shelf = () => {
  const { taken: k = { pages: [], pictures: [] }, more = [] } = things() ?? {}, cut = (x, n) => (x.split(' ').length > n ? `${x.split(' ').slice(0, n).join(' ')} ...` : x);
  return [k.symbol && `${k.symbol.file}: the symbol${k.symbol.whose ? ` of ${k.symbol.whose}` : ''}`, k.logo && k.logo.file !== k.symbol?.file && `${k.logo.file}: the logo. It comes on the last picture by itself`, ...k.pages.map((p) => `${p.file}: the page "${p.title}" of ${p.host}. On it stands:\n${rows(json(p.file.replace(/\.jpg$/, '.json'))?.words ?? []).filter((r) => r.text.split(' ').length > 2).sort((a, b) => b.s - a.s).slice(0, 10).map((r) => `     ${cut(r.text, 26)}`).join('\n')}`),
    ...[...k.pictures, ...more].map((p) => `${p.file}: ${p.sign ? 'the symbol of ' : ''}${p.title}${p.what && bare(p.what) !== bare(p.title) ? `. ${p.what}` : ''}${p.year && !`${p.title} ${p.what}`.includes(p.year) ? ` (${p.year})` : ''}`)].filter(Boolean).join('\n');
};
