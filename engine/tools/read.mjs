// npm run read -- "address" ["word"]: the text of a page, or only the passages with a word.
import { say } from './lib/say.mjs';
import { read } from './lib/web.mjs';

const [url, ...rest] = process.argv.slice(2), word = rest.join(' ').trim(); if (!/^https?:\/\//.test(url ?? '')) say.stop(url ? `"${url}" is no address of a page` : 'The address is missing', 'npm run read -- "https://en.wikipedia.org/wiki/Bicycle" "1885"');
const { text, wrong } = await read(url); if (wrong) say.stop(`${wrong[0].toUpperCase()}${wrong.slice(1)}: ${url}`, 'take another page about it: npm run find -- "words"');
if (/^\d+$/.test(word) && +word < 60) { const n = 9000, k = +word; console.log(text.slice((k - 1) * n, k * n)); say.done(`part ${k} of ${Math.ceil(text.length / n)}`); }
else if (word) { const low = text.toLowerCase(), out = []; let last = -1e9; for (let i = low.indexOf(word.toLowerCase()); i >= 0 && out.length < 14; i = low.indexOf(word.toLowerCase(), i + 1)) if (i > last + 420) { last = i; out.push(text.slice(Math.max(0, i - 200), i + 420).replace(/\s*\n\s*/g, ' / ')); } if (!out.length) say.stop(`"${word}" does not stand on this page`, 'look for another word, or run it without a word to see the whole text'); console.log(out.map((x) => `... ${x} ...`).join('\n\n')); say.done(`${out.length} passages with "${word}"`); }
else { console.log(text.slice(0, 9000)); say.done(text.length > 9000 ? `part 1 of ${Math.ceil(text.length / 9000)}. The next part: npm run read -- "${url}" 2   Only the passages with a word: npm run read -- "${url}" "word"` : 'this is the whole page'); }
