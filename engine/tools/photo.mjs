// npm run photo -- "what it shows": more free pictures, by words, from Wikimedia Commons. Without a number it lists what there
// is and puts it onto one sheet to look at; with a number it fetches that one into photos/ and notes whom to thank. What a film
// is about: see npm run things.
import { mkdirSync } from 'node:fs';
import { search, usable } from './lib/commons.mjs';
import { say } from './lib/say.mjs';
import { describe, fetched, keep, sheet, things } from './lib/things.mjs';

const args = process.argv.slice(2), n = /^\d+$/.test(args.at(-1) ?? '') && args.length > 1 ? +args.pop() : 0, q = args.join(' ').trim(); if (!q) say.stop('There are no words to look for', 'for example: npm run photo -- "safety bicycle 1885"');
const all = (await search(q).catch((e) => say.stop(`Wikimedia Commons does not answer (${e.message})`, 'wait a minute and run the same command again'))).filter(usable).sort((a, b) => b.free - a.free).slice(0, 8);
if (!all.length) say.stop(`There is no free picture for "${q}" that is large enough`, `take one or two plain words for one thing one can see: npm run photo -- "${q.split(/\s+/).slice(0, 2).join(' ')}". For the subject of the film itself npm run things finds more`);
if (!n) { const list = all.map((x, i) => ({ is: 'picture', x, n: i + 1 })); mkdirSync('data/found', { recursive: true }); const seen = await sheet(list).catch(() => ''); console.log(list.map((o) => `${describe(o)}\n      ${o.x.page}`).join('\n')); say.done(`${seen ? `on one sheet, with their numbers: ${seen}. Look at it before you choose.\n      ` : ''}Fetch one: npm run photo -- "${q}" 1`); process.exit(0); }
const x = all[n - 1]; if (!x) say.stop(`There are only ${all.length} pictures`, `npm run photo -- "${q}" shows them`); const f = await fetched({ is: 'picture', x }).catch((e) => say.stop(`It could not be fetched: ${e.message.split('\n')[0]}`, 'wait a minute and run the same command again')); if (!f) say.stop('This picture cannot be fetched', 'take another number');
const t = things() ?? {}; keep({ ...t, more: [...(t.more ?? []), f] }); say.done(`${f.file}: ${f.title}. In film.json: "image": "${f.file}". Whom to thank stands in photos/credits.txt`);
