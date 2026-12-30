// npm run next: looks at what is there and names the one next step, with what to read and what to write for it.
import { spawnSync } from 'node:child_process';
import { lookup } from 'node:dns/promises';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { answers, NINE } from './lib/answers.mjs';
import { misformed } from './lib/form.mjs';
import { readJson } from './lib/json.mjs';
import { json, outdated, pictureKey, soundKey } from './lib/key.mjs';
import { kit, REPAIR } from './lib/kit.mjs';
import { command } from './lib/place.mjs';
import { CACHE, page } from './lib/say.mjs';
import { get } from './lib/web.mjs';
import { checked, fill, imagine, review, what as meant, wish } from './lib/wish.mjs';

const done = [];
const again = 'Run npm run next again.', stopped = 'If it stops, do what stands after FIX, then run the same command again.', wait = 'While it says NOT DONE YET, run the same command again.';
/** Why a command stopped the last time, when nothing was changed since: nobody should run into the same wall twice. */
const wall = (cmd) => {
  const end = `data/jobs/${cmd}.exit`; if (!existsSync(end) || readFileSync(end, 'utf8') === '0') return ''; const when = statSync(end).mtimeMs; if (['film.json', 'terminal.json', 'shots.json', ...readdirSync('data/jobs').map((f) => `data/jobs/${f}`)].some((f) => existsSync(f) && statSync(f).mtimeMs > when + 50)) return '';
  const t = readFileSync(`data/jobs/${cmd}.log`, 'utf8'); if (t.includes('the computer was asleep')) return ''; const at = [t.lastIndexOf('STOP  '), t.search(/^\d+ things? to fix/m), t.search(/^FAIL  /m)].filter((i) => i >= 0); return at.length ? t.slice(Math.max(...at)).trim() : '';
};
/** Prints what is done and the next step, and ends. Several sentences become numbered small steps. */
const to = (what, next, ...how) => {
  const cmd = /^npm run (\w+)/.exec(next)?.[1], why = cmd && wall(cmd); if (why) { console.log(`${why}\n`); how = [`"${next}" stopped for the reason above the last time, and nothing was changed since. Running it again before that does not help.`, why.includes('or run:') ? 'Run the command that stands after "or run:", or do what stands after FIX.' : 'Do what stands after FIX.', `Then run: ${next}`, again]; next = 'first do what stands after FIX above'; }
  for (const d of done) console.log(`  [x] ${d}`); console.log(`  [ ] ${what}   <- you are here\n\nNEXT: ${next}`);
  how.forEach((h, i) => console.log(`      ${how.length > 1 ? `${i + 1}. ` : ''}${h}`)); console.log(''); process.exit(0);
};
/** What one has to know for the next step, printed right in front of it: nobody has to open a file. */
const show = (...parts) => { for (const p of parts) console.log(`${p}\n\n${'='.repeat(80)}\n`); };
/** A file somebody has written by hand, or the step to correct it. */
const own = (what, file) => { const { value, wrong } = readJson(file); if (wrong) { console.log(`${wrong}\n`); to(what, `correct ${file}`, 'Change only what is wrong in this line.', again); } return value; };

if (process.argv[2] === 'change' && existsSync('film.json')) { show(page('references/steps.md', '# How to change a film', '## Step 8')); console.log(`${spawnSync(process.execPath, ['tools/script.mjs'], { encoding: 'utf8' }).stdout.split('\nOK ')[0].trim()}\n`); to('the change', 'make the change with the commands shown above', 'The lines of the film stand directly above, with their numbers: "room 3" is changed with npm run set -- room.3.say "New sentence"', 'Then run npm run next, again and again until it says finished. It makes only what has changed.'); }
if (wish) console.log(`THE WISH: ${wish.replace(/\n+/g, ' / ')}\n`);
const k = kit(); if (k.gone.length) to('the kit itself', REPAIR, `These files are missing: ${k.gone.join(', ')}. Your own files stay as they are.`); if (k.changed.length) console.log(`note  files of the kit were changed: ${k.changed.join(', ')}\n      If you did not do this on purpose, put the original files back: ${REPAIR}\n`);
if (!existsSync('node_modules/remotion')) to('install the packages', 'npm install', 'Lines with "npm warn" do not matter.');
if (!existsSync(join(CACHE, 'machine.json'))) to('check this computer', 'npm run doctor', 'It installs what it can by itself and says how to get the rest.'); done.push('this computer is ready');

if (!existsSync('film.json')) { // first think, then write
  if (wish) await imagine(to, show, done);
  const text = existsSync('answers.txt') ? readFileSync('answers.txt', 'utf8') : '', wrong = text ? answers(text) : [], what = 'the story in nine answers';
  if (wrong.length) { console.log(`answers.txt is not finished:\n${wrong.map((w) => `  - ${w}`).join('\n')}\n`); to(what, 'correct answers.txt', 'Change the lines named above. Every answer stands on one line of its own and begins with its number: 1. ... 2. ... 3. ...', again); }
  if (!text) { show(page('references/story.md')); to(what, 'write the file answers.txt',
    'Learn the product before you write: read its README or its website, and run it once. What does it really print and show?',
    'If you can talk with the person now, ask in one message what you could not find out, at most five questions. If not, take your own best answer.',
    `Write answers.txt: nine lines, each beginning with its number. They answer these questions about YOUR product, and everything in them is true:\n${NINE.map((n) => `         ${n}`).join('\n')}`, again); }
  done.push(what); show(page('references/film-json.md'), `# film.example.json: a complete film about another product, in the right form\n\n${page('film.example.json')}`, `# answers.txt: your answers\n\n${text.trim()}`); to('the film in words', 'write the file film.json',
    'Take exactly the form of film.example.json above: the same parts, and the same names of fields. Leave no part out, except "terminal" when the product has no command line.',
    'Write every text new, from your nine answers above. Nothing of the other product may stay.',
    '"say" is what is spoken: at most 12 words, no digits (numbers as words). "show" is what stands on the screen: 2 to 6 of the same words.', `${again} It checks film.json and names every mistake.`);
}
const film = own('the film in words', 'film.json'), repair = (...a) => { const p = spawnSync(process.execPath, ['tools/plan.mjs', ...a], { encoding: 'utf8' }); if (p.status !== 0) { console.log(p.stdout + p.stderr); const same = json('data/tried.json'), text = readFileSync('film.json', 'utf8'), n = same?.text === text ? same.n + 1 : 1; mkdirSync('data', { recursive: true }); writeFileSync('data/tried.json', JSON.stringify({ text, n }));
  if (n > 1) console.log(`film.json IS STILL THE SAME as the last time (${n} times now): NOW is what stands in it, and it was not changed. Writing the whole file again does not help. Change only the place that is named above.\n`);
  to('a film without mistakes', 'correct film.json', p.stdout.includes('or run:') ? 'For every point above: run the command that stands after "or run:", or do what stands after FIX. The command changes only this one place; put better words into it if you know some.' : 'Do what stands after every FIX above. Change nothing else. (npm run set -- terminal.2.show "New words" changes one place.)', again); } return p.stdout; };
const free = wish && meant.kind !== 'product'; if (free) fill(to, show);
repair('check'); // its form and its words, before anything is recorded for it
if (free) { const lost = await checked(film); if (lost.length) { console.log(`${lost.map((w) => w.replace(/^Fact (\d+)/, 'facts.$1:')).join('\n')}\n`); to('a film without mistakes', 'correct the facts in film.json', 'Do what stands above. If the fact is not true, take it out of the film as well.', again); } }
const links = [['hook.page.source', film.hook?.page?.source], ...(film.facts ?? []).map((x, i) => [`facts.${i + 1}.source`, x.source])].filter(([, u]) => /^https?:\/\/\S+$/.test(u ?? '')), seen = json('data/links.json') ?? {}; // a source must exist: an invented one is worse than none
await Promise.all(links.filter(([, u]) => !(u in seen)).map(async ([, u]) => { try { const r = await get(u, { signal: AbortSignal.timeout(12000) }); seen[u] = r.status; await r.body?.cancel(); } catch (e) { if (e.cause?.code === 'ENOTFOUND' && (await lookup('registry.npmjs.org').then(() => true, () => false))) seen[u] = 404; } })); if (links.length) writeFileSync('data/links.json', JSON.stringify(seen));
const invented = links.filter(([, u]) => seen[u] === 404 || seen[u] === 410); if (invented.length) { console.log(`${invented.map(([at, u]) => `${at}: ${u} does not exist. A source must be a real address, where everybody can see that it is true\n    FIX: write the right address${at.startsWith('hook') ? ', or \"illustration\" when the page is only an example' : ', or the command that prints it; if there is none, take the number out of the film'}${at.startsWith('hook') ? `\n    or run: ${command(at, 'illustration')}` : ''}`).join('\n')}\n`); to('a film without mistakes', 'correct film.json', 'Do what stands after FIX above. Change nothing else.', again); }

/** The recordings or pictures the film uses: describe them, then make them. */
const footage = (what, names, file, key, have, cmd, describe, look) => {
  if (!names.length) return; const title = `${what}: ${names.join(', ')}`, gone = names.filter((n) => !existsSync(have(n))), example = file.replace('.json', '.example.json');
  if (!existsSync(file)) { if (!gone.length) return void done.push(title); show(...describe.pages, `# ${example}: the right form, for another product\n\n${page(example)}`); to(title, `write the file ${file}`, ...describe.how, again); }
  const J = own(title, file), shape = misformed(file, J); if (shape) { console.log(`${shape}\n`); to(title, `correct ${file}`, 'Do what stands after every FIX above.', again); }
  const few = key ? undefined : names.map((n) => [n, typed[n], (J[n]?.steps ?? []).filter((s) => s.type !== undefined || s.paste !== undefined).length]).find(([n, film_, here]) => J[n] && here < film_);
  if (few) { const at = film.terminal.lines.map((l, i) => [l, i + 1]).filter(([l], i, a) => l.do === 'type' && i && i < a.length - 1).at(-1)?.[1] ?? film.terminal.lines.length; to(title, 'make the two files fit together', `film.json has ${few[1]} lines with "do": "type", and each of them needs a command of its own. But "${few[0]}" in terminal.json types only ${few[2]}.`, `Either add the missing command to "steps" in terminal.json, or take a line out of film.json, for example this one: ${command(`terminal.${at}`)}`, again); }
  const list = (key ? J[key] : J) ?? {}, lost = gone.filter((n) => !(n in list) && n !== 'pictures'), old = names.filter((n) => !gone.includes(n) && outdated(file, J, n)), open = names.filter((n) => gone.includes(n) || old.includes(n)); if (!open.length) return void done.push(title);
  if (lost.length) to(title, `add ${lost.map((n) => `"${n}"`).join(' and ')} to ${file}`, `film.json uses ${lost.length > 1 ? 'these names' : 'this name'}, but ${file} does not describe ${lost.length > 1 ? 'them' : 'it'}. It describes: ${Object.keys(list).join(', ') || 'nothing'}. Correct the names in one of the two files. (How to describe it: references/footage.md)`, again);
  to(title, `npm run ${cmd} -- ${open.join(' ')}`, ...(old.length ? [`${file} was changed since ${old.join(', ')} ${old.length > 1 ? 'were' : 'was'} made, so ${old.length > 1 ? 'they have' : 'it has'} to be made again.`] : []), stopped, look, again);
};
const uniq = (a) => [...new Set(a.filter(Boolean))], T = film.terminal, R = film.room?.lines ?? [], screens = uniq(R.filter((l) => l.do === 'screen').map((l) => l.screen));
const typed = {}; if (T) { let now = T.recording; for (const l of T.lines ?? []) { now = l.recording ?? now; if (l.do === 'type' && now) typed[now] = Math.max((typed[now] ?? 0) + 1, l.step ?? 0); } }
if (T) footage('the terminal recorded', uniq([T.recording, ...(T.lines ?? []).map((l) => l.recording)]), 'terminal.json', null, (n) => `public/casts/${n}.json`, 'record',
  { pages: [page('references/footage.md', '', '## shots.json')], how: [`Write terminal.json in the form shown above, with the real commands of your product. ${Object.entries(typed).map(([n, c]) => `The recording is called "${n}", as in film.json, and has ${c} step${c > 1 ? 's' : ''} with "type", one for each line with "do": "type"`).join('. ')}.`, 'Try the commands yourself first, so that you know what they print. "until" is a text from the last thing they print.'] },
  'It prints the rows of the screen. In film.json, the "text" of every "mark" must be words from these rows, letter by letter.');
footage('the screens photographed', screens, 'shots.json', 'screens', (n) => `public/web/${n}.json`, 'shots',
  { pages: [page('references/footage.md', '## shots.json')], how: [`Write shots.json in the form shown above, with the real address and pages of your product. It needs ${screens.length > 1 ? 'these screens' : 'this screen'}, called as in film.json: ${screens.join(', ')}.`] },
  'Look at the pictures in public/web/, or read the words of each picture that are printed: is it the right page, finished, with nothing private on it, and does it show what the voice says over it?');
if (R.some((l) => l.do === 'pictures')) footage('the pictures before and after', ['pictures'], 'shots.json', 'pictures', () => 'public/pictures/pictures.json', 'shots', { pages: [page('references/footage.md', '**Before and after**', '**An app that needs')], how: ['Write shots.json with "pictures", as described above.'] }, 'Look at the pictures in public/pictures/.');

const planned = repair(); done.push('film.json has no mistakes'); if (free) { review(to, show, planned.split('\n').filter((l) => /^ +note /.test(l) && !l.includes('the name is not written next to it')).map((l) => l.replace(/^ +note +/, ''))); done.push('the text read as a viewer'); }
const plan = json('data/plan.json'), key = pictureKey(), looked = json('data/looked.json'), look = ['It draws every moment that matters and checks that all words can be read. If it finds something, do what stands after FIX.', 'Look at the sheets it names, and go through the list it prints. If you cannot see pictures, ask the person to look, and go on.', again];
const read = json('data/voice.json')?.lines?.map((l) => l.say) ?? [], reread = ['hook', 'terminal', 'room', 'end'].flatMap((x) => film[x]?.lines ?? []).every((l) => !l.say || read.includes(l.say)); // the same words, only another narrator
if (plan.estimated) { if (looked?.key !== key && !reread) to('look at every moment', 'npm run look', ...look); if (!reread) done.push('every moment looked at'); to('the voice', 'npm run voice', `The first time it fetches the narrator (about 3 GB). ${wait}`, again); }
done.push(`the voice: take ${json('data/voice.json')?.take ?? 'own'}`); if (looked?.key !== key) to('look once more, now with the real timing', 'npm run look', ...look); done.push('every moment looked at');
const sound = soundKey(), last = json('data/film.json'), same = (x) => x?.key === key && x?.sound === sound;
if (!same(json('data/previewed.json')) && !same(last)) to('the preview', 'npm run preview', `It mixes the sound and draws the whole film small. ${wait}`, ...(wish ? ['Tell the person that they can watch out/preview.mp4 already, and go on without waiting for an answer.'] : ['Ask the person to watch out/preview.mp4, with sound.']), again); done.push('the preview: out/preview.mp4');
if (!same(last) || !existsSync(last.file)) { show(page('references/steps.md', '# How to change a film', '## Step 8')); to('the film', 'npm run film', wish ? 'Start it now. If the person wants a change meanwhile, make it as shown above, and run npm run next instead.' : 'Start it when the person says that the preview is right. If they want a change, make it as shown above, and run npm run next instead.', `It takes longest. ${wait}`, again); } done.push(`the film: ${last.file}`);
const ok = json('data/verified.json'); if (!same(ok) || !ok.ok) to('the final check', 'npm run verify', 'Every line must say PASS. A FAIL says what to do.', again); done.push('all checks passed');
for (const d of done) console.log(`  [x] ${d}`); console.log(`\nOK    finished: ${last.file}\n      Give the person this file, and tell them in a few plain sentences:\n\n${page('references/steps.md', '- what the film shows', '## What the kit cannot do')}`);
