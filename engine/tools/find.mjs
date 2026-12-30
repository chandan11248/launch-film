// npm run find -- "words": looks for pages about something in the English Wikipedia, whose pages every program may read.
import { say } from './lib/say.mjs';
import { get, plain } from './lib/web.mjs';

const q = process.argv.slice(2).join(' ').trim(); if (!q) say.stop('There are no words to look for', 'for example: npm run find -- "history of the bicycle"');
let r; try { r = await (await get(`https://en.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'query', list: 'search', srsearch: q, srlimit: '7', format: 'json' })}`)).json(); } catch (e) { say.stop(`Wikipedia cannot be reached (${e.cause?.code ?? e.message})`, 'check the internet and run it again, or look with your own web search'); }
const hits = r.query?.search ?? []; if (!hits.length) say.stop(`Nothing was found for "${q}"`, 'use fewer words, for example only the name');
for (const h of hits) console.log(`${h.title}\n   https://en.wikipedia.org/wiki/${encodeURIComponent(h.title.replace(/ /g, '_')).replace(/%2C/g, ',').replace(/%3A/g, ':')}\n   ${plain(h.snippet).replace(/\n/g, ' ')}`);
say.done('read one of them: npm run read -- "address". Only the text of the page counts, not these few words. Pages of your own web search are as good, best of all the official page');
