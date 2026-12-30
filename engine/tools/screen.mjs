// npm run screen -- NAME [SECOND]: prints what a recording shows at a second (default: at its end).
import { readFileSync } from 'node:fs';
import { need, say } from './lib/say.mjs';
const [name, at] = process.argv.slice(2); if (!name) say.stop('Which recording?', 'npm run screen -- NAME [SECOND]'); const f = `public/casts/${name}.json`; need(f, `npm run record -- ${name}`);
const c = JSON.parse(readFileSync(f, 'utf8')), t = at === undefined ? 1e9 : +at, fr = [...c.frames].reverse().find((x) => x.t <= t) ?? c.frames[0];
console.log(`${name} at ${fr.t.toFixed(2)} s (of ${c.frames[c.frames.length - 1].t.toFixed(1)}); commands: ${c.steps.map((s, i) => `${i + 1}: typed ${s.type.toFixed(1)}, Enter ${s.enter.toFixed(1)}, done ${s.settled.toFixed(1)}`).join(' | ')}`);
fr.r.forEach((r, y) => { const a = new Array(c.cols).fill(' '); for (const [x, , s] of c.pool[r]) [...s].forEach((ch, i) => { a[x + i] = ch; }); const l = a.join('').trimEnd(); if (l) console.log(`${String(y).padStart(3)} | ${l}`); });
