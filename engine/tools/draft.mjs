// npm run draft: the three directions for this kind of film. npm run draft -- A writes film.json from one of them, with the
// form right and a note in every place that says what belongs there. npm run draft -- own night classic crowd photos maze words
// does the same with a floor, letters and scenes of one's own choice.
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { facts, idea } from './lib/idea.mjs';
import { json } from './lib/key.mjs';
import { before, board, DIRECTIONS, fits, own as mine, sound } from './lib/kinds.mjs';
import { pretty } from './lib/place.mjs';
import { need, page, say } from './lib/say.mjs';
import { VOICES } from './lib/voices.mjs';

need('idea.txt', 'npm run next'); const { v } = idea(readFileSync('idea.txt', 'utf8')), args = process.argv.slice(2).map((x) => x.toUpperCase()), free = args[0] === 'OWN', pick = free ? 'own' : args.find((x) => /^[ABC]$/.test(x)), set = DIRECTIONS[v.kind]; if (!set) say.stop(`There is no direction for "${v.kind}"`, 'npm run next');
const found = json('data/things.json'), real = { ...found?.taken, pictures: [...(found?.taken?.pictures ?? []), ...(found?.more ?? [])] }, most = fits(existsSync('wish.txt') ? readFileSync('wish.txt', 'utf8') : ''), tracks = JSON.parse(readFileSync('tools/tracks.json', 'utf8')), turn = [...`${v.name}${v.thought}`].reduce((a, c) => a + c.charCodeAt(0), 0) % 3, last = before(), like = (d) => (last[0]?.look.floor === d.look.floor) + (last[0]?.look.type === d.look.type), kept = !pick || !existsSync('data/directions.json') ? null : JSON.parse(readFileSync('data/directions.json', 'utf8'));
const list = (kept?.map((n) => set.find((d) => d.name === n)).filter(Boolean).length === 3 ? kept.map((n) => set.find((d) => d.name === n)) : set.map((_, i) => set[(i + turn) % 3]).sort((a, b) => like(a) - like(b))).map((d, i) => ['ABC'[i], d]); // not every film begins with the same one, and what looks least like the last film comes first
const SAYS = Object.fromEntries([...page('references/scenes.md').matchAll(/^\| `(\w+)` \| [^|]+ \| ([^|]+) \|/gm)].map((m) => [m[1], m[2].trim()]));
const FLOOR = { paper: 'white paper', night: 'a dark floor', tint: 'a floor in a light tone of the colour' }, TYPE = { modern: 'clear modern letters', classic: 'elegant letters with serifs', friendly: 'round friendly letters', loud: 'wide heavy letters' };
if (!pick) { mkdirSync('data', { recursive: true }); writeFileSync('data/directions.json', JSON.stringify(list.map(([, d]) => d.name)));
  for (const [x, d] of list) console.log(`${x}  "${d.name}": ${d.picture}\n   ${FLOOR[d.look.floor]}, ${TYPE[d.look.type]}; the voice: ${VOICES[sound(d.look)[1]].about}; the music: ${tracks[sound(d.look)[0]].mood}\n   scenes: ${board(d, real, most).map((l) => l.do).join(', ')}\n`);
  if (last.length) console.log(`The last films here. The new one should not look like them:\n${last.map((f) => `   ${f.name}: ${FLOOR[f.look.floor]}, ${TYPE[f.look.type]}; scenes: ${f.scenes.join(', ')}`).join('\n')}\n`);
  console.log('Your own: npm run draft -- own night classic crowd photos maze gate words\n   first the floor (paper, night, tint), then the letters (modern, classic, friendly, loud), then 5 to 7 scenes in your order. What each scene says:\n   ' + Object.entries(SAYS).map(([k, x]) => `${k}: ${x}`).join('; ') + '\n');
  say.done('choose the one whose picture fits the surprise of this film best: npm run draft -- A (or B, or C, or own ...)'); process.exit(0); }
if (existsSync('film.json') && !args.includes('AGAIN')) say.stop('film.json is there already', `go on with it: npm run next. To begin again with this direction: npm run draft -- ${pick} again (the old file is kept as film.old.json)`);
if (existsSync('film.json')) renameSync('film.json', 'film.old.json'); rmSync('data/reviewed.json', { force: true });
const d = free ? mine(args.slice(1).filter((x) => x !== 'AGAIN').map((x) => x.toLowerCase()), SAYS) : list.find(([x]) => x === pick)[1]; if (typeof d === 'string') say.stop(d, 'for example: npm run draft -- own night classic crowd photos maze gate words'); const own = !/^(the person|nobody|none|no one|no-?body|own|mine|me)\b/i.test(v.owner), told = existsSync('facts.txt') ? facts(readFileSync('facts.txt', 'utf8')) : [];
writeFileSync('film.json', `${pretty({ name: v.name, url: v.last_line, ...(real?.logo ? { logo: real.logo.file } : {}), accent: v.colour, look: d.look, music: sound(d.look)[0], voice: { style: sound(d.look)[1] }, ...(own ? { not_by: v.owner.replace(/["“”.]/g, '').trim() } : {}), room: { lines: board(d, real, most) }, end: { lines: [{ do: 'name', say: `TODO say: the name as it is spoken, or a short sentence with it` }, { do: 'tagline', say: 'TODO say: the last sentence, at most 7 words. It answers the first scene and leaves the thought of the film behind, in other words than before', show: 'TODO show: the same words, one of them *marked*' }] }, facts: told.map((f) => ({ claim: f.claim, source: f.source })) })}\n`);
say.done(`film.json is written in the direction "${d.name}". Next: npm run next`);
