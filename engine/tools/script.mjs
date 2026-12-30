// npm run script: the film as a text to read aloud, with questions a good director asks. npm run script -- good: it stays so.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { need, say } from './lib/say.mjs';

need('film.json', 'npm run next'); const f = JSON.parse(readFileSync('film.json', 'utf8')), plain = (x) => [x ?? ''].flat().join(' ').replace(/\*/g, '');
if (process.argv[2] === 'good') { mkdirSync('data', { recursive: true }); writeFileSync('data/reviewed.json', JSON.stringify({ good: true })); say.done('the text stays as it is. Next: npm run next'); process.exit(0); }
for (const act of ['hook', 'terminal', 'room', 'end']) (f[act]?.lines ?? []).forEach((l, i) => console.log(`${act} ${i + 1}, ${l.do}: ${l.say ? `"${plain(l.say)}"` : '(nobody speaks)'}${l.show ? `   on the screen: ${plain(l.show)}` : ''}${l.items ? `\n      ${l.items.map((x) => [x.date, x.name, x.back && `-> ${x.back}`, x.text].filter(Boolean).join(' ')).join(' | ')}` : ''}`));
say.done('this is the text of the film');
