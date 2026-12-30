// npm run sound: fetches effects and music if they are missing, then mixes the film's sound.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fetchSounds } from './assets.mjs';
import { job } from './lib/job.mjs';
import { json, soundKey } from './lib/key.mjs';
import { cut, uv } from './lib/py.mjs';
import { need, say } from './lib/say.mjs';

const args = process.argv.slice(2); need('data/cues.json', 'npm run plan'); if (args[0] !== '--work') { await job('sound', 'tools/sound.mjs', ['--work', ...args]); process.exit(0); }
if (!args.includes('again') && json('data/mixed.json')?.key === soundKey() && existsSync('public/audio/mix.wav')) { say.done('the sound is mixed already: public/audio/mix.wav'); process.exit(0); }
const { music, track } = JSON.parse(readFileSync('data/cues.json', 'utf8')), lost = await fetchSounds(music);
if (track.url && !existsSync(`public/music/${music}.mp3`)) say.stop(`The music could not be fetched: ${lost.find((x) => x.what === 'music')?.why}`, `check the internet and run this again. If it still fails, open ${track.page} in a browser, download the track and save it as public/music/${music}.mp3. Or set "music": "none" in film.json to go on without music`);
if (track.file && !existsSync(track.file)) say.stop(`The music file ${track.file} is gone`, 'put it back, or choose another track in film.json');
const r = spawnSync(...uv('tools/sound.py'), { stdio: 'inherit' });
if (r.error) say.stop('Python\'s runner uv is not installed', 'run: npm run doctor'); if (cut(r)) say.stop('The mix was stopped from outside, most likely because the memory of this computer was full', 'close programs you do not need, then run the same command again'); if (r.status !== 0) say.stop('The mix was not finished; the reason is printed above', 'if it says that a package could not be downloaded, check the internet and run the same command again'); if (!lost.length) writeFileSync('data/mixed.json', JSON.stringify({ key: soundKey() })); say.done('the sound is mixed: public/audio/mix.wav');
