// npm run music: which music there is. npm run music -- add NAME FILE: makes a piece of music of your own ready for the film
// (finds its tempo, first full bar, calm opening, richest part, last chords and key). Keeps it in public/music and music.json.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { json } from './lib/key.mjs';
import { uv } from './lib/py.mjs';
import { say } from './lib/say.mjs';
const [what, name, file] = process.argv.slice(2), given = JSON.parse(readFileSync('tools/tracks.json', 'utf8')), own = json('music.json') ?? {};
if (what !== 'add') { for (const [n, t] of Object.entries({ ...given, ...own })) console.log(`  "${n}"  ${t.by ? `${t.title} by ${t.by}, ` : t.file ? `${t.title}, ` : ''}${t.bar === undefined ? 'no music' : `${t.bpm} beats a minute${t.mood ? `. ${t.mood}` : ''}`}`); console.log('\nIn film.json: "music": "NAME". Your own: npm run music -- add NAME FILE.mp3'); process.exit(0); }
if (!name || !file) say.stop('A name and a file are needed', 'npm run music -- add calm ~/Downloads/calm.mp3'); if (!/^[a-z0-9][a-z0-9-]{0,30}$/.test(name) || given[name]) say.stop(`"${name}" cannot be used as a name`, `use small letters, digits and hyphens${given[name] ? ', and not the name of the music that comes with the kit' : ''}`); if (!existsSync(file)) say.stop(`The file ${resolve(file)} does not exist`, 'give the whole path of the music file, in quotes if it has spaces');
const r = spawnSync(...uv('tools/music.py', file), { encoding: 'utf8' }); if (r.error) say.stop('Python\'s runner uv is not installed', 'run: npm run doctor'); if (r.status !== 0) say.stop(`The music could not be measured: ${r.stderr.trim().split('\n').pop()}`, 'try another file, or run: npm run doctor');
const m = JSON.parse(r.stdout.trim().split('\n').pop()); if (m.stop) say.stop(`This music does not fit: ${m.stop}`, m.do);
const to = `public/music/${name}${extname(file).toLowerCase() || '.mp3'}`, at = (t) => `${Math.floor(t / 60)}:${`${Math.floor(t % 60)}`.padStart(2, '0')}`; mkdirSync('public/music', { recursive: true }); if (resolve(file) !== resolve(to)) copyFileSync(file, to);
const { seconds, levels: _, ...found } = m; writeFileSync('music.json', JSON.stringify({ ...own, [name]: { title: name, file: to, ...found } }, null, 2)); const b = 60 / m.bpm;
console.log(`${name}: ${m.bpm} beats a minute, ${m.key}, ${at(seconds)} long. The calm opening is taken from ${at(m.open)}, the beat starts at ${at(m.bar)}, the richest part is at ${at(m.bar + m.full * b)}.`);
say.done(`write "music": "${name}" in film.json. Then run npm run next, and listen to the preview: only a person can hear whether the music fits. Make sure that its licence allows your film`);
