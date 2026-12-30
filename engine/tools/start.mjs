// node ~/.film/tools/start.mjs "the wish": makes a folder of its own for this film, with everything in it, and says how to go
// on. Without a wish it goes back to the film that was worked on last. A wish that sounds like a change of a film that is there
// already makes no new one by itself: it shows both ways (start.mjs new "the wish" begins a new film in any case).
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = dirname(dirname(fileURLToPath(import.meta.url))), film = (d) => existsSync(join(d, 'tools/next.mjs')) && existsSync(join(d, 'film.example.json')), base = film('.') ? resolve('..') : resolve('.'); // a new film stands beside the others, never inside one
const fresh = process.argv[2] === 'new' && process.argv.length > 3, wish = process.argv.slice(fresh ? 3 : 2).join(' ').replace(/\s+/g, ' ').trim(), end = (s, code) => { console.log(s); process.exit(code); }, go = (d) => `\nNEXT: cd "${d}" && npm run next\n      The film is made in this folder and nowhere else. Begin every command with: cd "${d}" &&\n      Do what stands after NEXT, then run npm run next again, until it says "finished".`;
const when = (d) => Math.max(...['wish.txt', 'idea.txt', 'film.json', 'data/film.json'].map((f) => join(d, f)).filter(existsSync).map((f) => statSync(f).mtimeMs)), all = readdirSync(base).map((d) => join(base, d)).filter((d) => existsSync(join(d, 'wish.txt')) && film(d)).sort((a, b) => when(b) - when(a)), said = (d) => readFileSync(join(d, 'wish.txt'), 'utf8').trim();
if (!wish) {
  if (!all.length) end(`STOP  There is no wish, and no film was begun in ${base}\n      FIX: ask the person what the film should be about, then run this again with their answer in quotation marks`, 1);
  end(`OK    the film that was worked on last: ${all[0]}\n      Its wish: "${said(all[0])}"${all.length > 1 ? `\n      Other films here: ${all.slice(1, 6).join(', ')}` : ''}\n${go(all[0])}`, 0);
}
const DULL = /^(an?|the|of|for|me|my|our|us|we|i|it|its|is|are|be|to|in|on|at|by|with|and|or|that|this|these|some|please|pls|hey|make|making|create|build|do|does|give|show|want|need|would|like|could|can|you|your|new|nice|cool|good|great|best|premium|high|end|quality|professional|creative|short|video|videos|film|movie|clip|animation|motion|graphics?|about|suppose|told|him|how|what|which)$/i;
const words = wish.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, '').split(/[\s-]+/).filter((w) => w && !DULL.test(w)).slice(0, 4), slug = words.join('-').slice(0, 32).replace(/-$/, '') || 'new'; let dir = join(base, `film-${slug}`); for (let i = 2; existsSync(dir); i++) dir = join(base, `film-${slug}-${i}`);
const CHANGE = /\b(dark|light|bright|short|long|fast|slow|loud|quiet|soft|calm|big|small|warm|cold|funn|seriou|simpl|clear|strong|deep|better)\w*er\b|\b(other|another|different|instead|again|change|remove|replace|without|fix|correct|redo|more|less|better|take out|leave out)\b/i;
if (all.length && !fresh && CHANGE.test(wish)) { // is it this film or a new one? Only somebody who understands the wish can say
  const near = (d) => words.filter((w) => w.length > 2 && said(d).toLowerCase().includes(w)).length, list = [...all].sort((a, b) => near(b) - near(a)).slice(0, 5);
  end(`OK    Films that are here already:\n${list.map((d) => `      ${d}   (its wish: "${said(d)}")`).join('\n')}\n\nNEXT: decide what the person means\n      A change of a film that is here: cd "${list[0]}" && npm run next -- change\n      A new film about something else: node "${fileURLToPath(import.meta.url)}" new "${wish.replace(/["$`\\]/g, '')}"`, 0);
}
const names = [...Object.keys(JSON.parse(readFileSync(join(HOME, 'tools/manifest.json'), 'utf8'))), 'tools/manifest.json', 'package-lock.json'];
for (const f of names) if (existsSync(join(HOME, f))) { mkdirSync(dirname(join(dir, f)), { recursive: true }); copyFileSync(join(HOME, f), join(dir, f)); }
if (existsSync(join(HOME, 'node_modules/remotion')) && process.platform !== 'win32') spawnSync('cp', [...(process.platform === 'darwin' ? ['-Rc'] : ['-R', '--reflink=auto']), join(HOME, 'node_modules'), join(dir, 'node_modules')], { stdio: 'ignore' }); // the same blocks on the disk, so it takes no room; if it fails, npm run next says "npm install"
writeFileSync(join(dir, 'wish.txt'), `${wish}\n`); end(`OK    a new folder for this film: ${dir}\n      The wish: "${wish}"\n${go(dir)}`, 0);
