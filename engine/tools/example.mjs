// npm run example: puts the example film in place. It is about "Stillup", an invented link checker that really runs (sample/).
import { copyFileSync, existsSync } from 'node:fs';
import { say } from './lib/say.mjs';
const files = ['film', 'terminal', 'shots'], own = files.filter((f) => existsSync(`${f}.json`));
if (own.length) say.stop(`this folder already has its own ${own.map((f) => `${f}.json`).join(', ')}`, 'try the example in a fresh copy of this folder, so that nothing of yours is overwritten');
for (const f of files) copyFileSync(`${f}.example.json`, `${f}.json`);
say.done('the example is in place: film.json, terminal.json, shots.json. Now run: npm run next');
