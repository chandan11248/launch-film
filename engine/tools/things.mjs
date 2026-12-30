// npm run things: looks for the real things of this film: its symbol, the pages its facts come from, and free pictures.
// npm run things -- take 3 5 6: fetches these into photos/. npm run things -- of "Boeing 747": more pictures, from another
// article. npm run things -- again: looks once more. npm run things -- none "why": the film does without them.
import { existsSync, readFileSync } from 'node:fs';
import { idea } from './lib/idea.mjs';
import { job } from './lib/job.mjs';
import { need, say } from './lib/say.mjs';
import { CHOOSE, describe, fetched, gather, keep, offer, sheet, things } from './lib/things.mjs';

need('idea.txt', 'npm run next'); const args = process.argv.slice(2), [what, ...rest] = args, t = things(), { v } = idea(readFileSync('idea.txt', 'utf8'));
if (what === 'none') { const why = rest.join(' ').trim(); if (why.length < 8) say.stop('The reason is missing', 'npm run things -- none "why this film is better without real pictures"'); keep({ ...(t ?? { symbols: [], pages: [], pictures: [], mine: [] }), taken: { pages: [], pictures: [] }, none: why }); say.done('the film does without real pictures. Next: npm run next'); process.exit(0); }

if (what === 'take') { // ---- fetch the chosen ones ----
  if (!t?.symbols) say.stop('Nothing was looked for yet', 'npm run things'); const all = offer(t), want = [...new Set(rest.join(' ').match(/\d+/g)?.map(Number) ?? [])], lost = want.filter((n) => !all[n - 1]); if (!want.length && all.some((o) => o.is !== 'symbol')) say.stop('The numbers are missing', 'npm run things -- take 3 4 6   (the numbers stand in front of the things)'); if (lost.length) say.stop(`There is no number ${lost.join(', ')}`, `the numbers go from 1 to ${all.length}`);
  const signs = all.filter((o) => o.is === 'symbol'), chosen = [...new Set([...all.filter((o) => o.is === 'own' && o.x.named) /* named in the wish */, ...want.map((n) => all[n - 1])])], asked = chosen.filter((o) => o.is === 'symbol'), wide = (o) => o.x.w / o.x.h > 1.7, named = v.name && t.main && t.main.title.toLowerCase().includes(v.name.toLowerCase()), old = t.taken ?? {}, have = new Map([old.symbol, old.logo, ...(old.pages ?? []), ...(old.pictures ?? [])].filter((x) => x && existsSync(x.file)).map((x) => [x.key, x]));
  if (chosen.filter((o) => o.is === 'page').length > 2 || chosen.filter((o) => !['page', 'symbol'].includes(o.is)).length > 6) say.stop('That is more than one film can show', 'at most 2 pages and 6 pictures: take the ones that tell something'); const get = async (o, key = `${o.is} ${o.x.title ?? o.x.url} ${o.x.url ?? ''}`) => { if (have.has(key)) return have.get(key); const f = await fetched(o).catch((e) => say.stop(`${o.x.title ?? o.x.url} could not be fetched: ${e.message.split('\n')[0]}`, 'wait a minute, then run the same command again')); if (!f) say.note(`${o.x.title} cannot be fetched and is left out`); return f && { ...f, key }; };
  const taken = { pages: [], pictures: [] };
  if (v.kind === 'compare' && signs.some((o) => o.x.other)) { for (const who of [...new Set(signs.map((o) => o.x.of))].slice(0, 3)) { const o = (asked.length ? asked : signs).find((s) => s.x.of === who); const f = o && (await get({ ...o, is: 'old symbol' })); if (f) taken.pictures.push({ ...f, title: who, sign: true }); } } // both symbols side by side, and none of them on the last picture
  else { const pool = asked.length ? asked : signs, small = pool.find((o) => !wide(o)), large = pool.find(wide); if (small) taken.symbol = await get(small); if (large && (named || !small || asked.includes(large))) taken.logo = await get(large); taken.symbol ??= taken.logo; taken.logo ??= taken.symbol; }
  for (const o of chosen.filter((x) => x.is !== 'symbol')) { const f = await get(o); if (!f) continue; if (o.is === 'page') taken.pages.push(f); else if (o.is === 'own' && /logo|symbol|icon|mark/i.test(o.x.title) && !taken.logo) { taken.logo = taken.symbol = { ...f, own: true }; } else taken.pictures.push(f); }
  keep({ ...t, taken, none: undefined }); for (const [k, x] of Object.entries({ 'the symbol': taken.symbol, 'the logo for the last picture': taken.logo === taken.symbol ? null : taken.logo })) if (x) console.log(`${k}: ${x.file}`); for (const x of [...taken.pages, ...taken.pictures]) console.log(`${x.file}: ${x.title}`);
  say.done('they are in photos/, and photos/credits.txt says whom to thank. Next: npm run next'); process.exit(0);
}

if (what === '--work') { // ---- look for them ----
  const more = rest[0] === 'of' ? rest.slice(1).join(' ') : ''; const found = await gather((s) => console.log(`      ${s}`), more), list = offer(found); if (list.length > 0) await sheet(list).catch(() => {}); if (!list.length) { found.taken = { pages: [], pictures: [] }; found.none = 'nothing was found'; } else if (t?.taken && !t.none) found.taken = t.taken; if (t?.more) found.more = t.more; keep(found);
  console.log(`\n${list.map(describe).join('\n')}\n`); for (const n of found.notes) say.note(n); if (!list.length) say.done('no symbol, page or picture was found for exactly this subject. A free picture of something that belongs to it (a loaf, a cup, a mountain) can still be had: npm run photo -- "fresh bread". Never show a place or a person as if it were theirs. If the film is good without: npm run next'); else say.done(`${list.length} things. On one sheet, with their numbers: data/found/choice.jpg\n\nNOW CHOOSE: npm run things -- take 3 5 6   (with your numbers)\n${CHOOSE.map((x) => `      ${x}`).join('\n')}`); process.exit(0);
}
if (what === 'of' && !rest.length) say.stop('The name of the article is missing', 'npm run things -- of "Boeing 747"'); if (what && !['of', 'again'].includes(what)) say.stop(`"${what}" is unknown here`, 'npm run things -- take 3 5 6, or -- of "Boeing 747", or -- again, or -- none "why"');
await job('things', 'tools/things.mjs', ['--work', ...args]);
