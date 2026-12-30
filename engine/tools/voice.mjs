// npm run voice                makes takes of the narrator, listens to each, compares it with the script and keeps the best
// npm run voice -- more        three more takes, then the best of all
// npm run voice -- use 23      keeps take 23, whatever the scores say
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import { job } from './lib/job.mjs';
import { free } from './lib/machine.mjs';
import { getModels } from './lib/models.mjs';
import { cut, uv } from './lib/py.mjs';
import { CACHE, need, say } from './lib/say.mjs';
import { reader, VOICES } from './lib/voices.mjs';

const SEEDS = [59, 11, 23, 97, 31, 47, 71, 83, 5, 17, 29, 41, 13, 37, 61], GOOD = 82, args = process.argv.slice(2), work = args[0] === '--work', [what, which] = work ? args.slice(1) : args;
need('film.json', 'npm run next');
if (!work) { const r = spawnSync(process.execPath, ['tools/plan.mjs'], { encoding: 'utf8' }); if (r.status !== 0) { process.stdout.write(r.stdout + r.stderr); process.exit(r.status ?? 1); } } // no voice for a film with mistakes in it
const film = JSON.parse(readFileSync('film.json', 'utf8')), v = film.voice ?? {}, lines = ['hook', 'terminal', 'room', 'end'].flatMap((a) => film[a]?.lines ?? []).map((l) => l.say).filter(Boolean), who = VOICES[v.style ?? 'documentary'], style = who?.text ?? v.style, words = lines.join(' ').split(/\s+/).length;
const apple = process.platform === 'darwin' && process.arch === 'arm64', nvidia = () => { try { return +execFileSync('nvidia-smi', ['--query-gpu=memory.total', '--format=csv,noheader,nounits'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().split('\n')[0] >= 7000; } catch { return false; } }, ram = os.totalmem() / 2 ** 30;
const engine = v.file ? 'own' : v.engine === 'kokoro' ? 'kokoro' : apple && (ram > 11 || v.engine) ? 'qwen-mlx' : nvidia() || v.engine ? 'qwen-torch' : 'kokoro', key = createHash('sha256').update(JSON.stringify([lines, engine, engine.startsWith('qwen') ? style : v.file ? readFileSync(v.file).length : ''])).digest('hex').slice(0, 10), dir = `voice/takes/${key}`;
const now = existsSync('data/voice.json') ? JSON.parse(readFileSync('data/voice.json', 'utf8')) : null, study = (n) => `${dir}/${n}.json`, takes = () => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => ({ n: f.slice(0, -5), ...JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')) })).sort((a, b) => b.score - a.score) : []);
const keep = (t) => {
  copyFileSync(`${dir}/${t.n}.wav`, 'voice/take.wav'); writeFileSync('data/voice.json', JSON.stringify({ file: 'voice/take.wav', key, reader: reader(film.voice), take: t.n, engine, lines: t.lines }, null, 1)); console.log('');
  for (const w of t.wrong) say.note(`"${w.line}" was heard as "${w.heard}". Read it differently: write difficult words the way they sound, or change the line`); for (const l of t.together) say.note(`there is no pause before "${l}"; end the line before it with a full stop`); for (const l of t.pauses) say.note(`there is a long pause inside "${l}"`);
  const r = spawnSync(process.execPath, ['tools/plan.mjs'], { encoding: 'utf8' }); if (r.status !== 0) { process.stdout.write(r.stdout + r.stderr); process.exit(r.status ?? 1); } console.log(r.stdout.trim().split('\n').filter((l) => !/^(OK|logo)/.test(l)).join('\n')); console.log('');
  say.done(`the voice is take ${t.n} (score ${Math.round(t.score)}, ${t.wrong.length ? `${t.wrong.length} lines read wrong` : 'every line read right'}), in voice/take.wav, and the film now follows it. Other takes: ${takes().filter((x) => x.n !== t.n).map((x) => `${x.n} (score ${Math.round(x.score)}${x.wrong.length ? ', with mistakes' : ''})`).join(', ') || 'none'}`); console.log(`      A computer cannot judge whether a voice is beautiful: a person should listen to it. To change it: ${t.n === 'own' ? 'record it again, replace the file and run npm run voice' : 'npm run voice -- use NUMBER, or: npm run voice -- more'}`);
};

if (what === 'use') { const t = takes().find((x) => x.n === String(which)); if (!t) say.stop(`There is no take "${which ?? ''}" of this script`, takes().length ? `choose one of: ${takes().map((x) => x.n).join(', ')}` : 'make some first: npm run voice'); keep(t); process.exit(0); }
if (what && what !== 'more') say.stop(`npm run voice does not know "${what}"`, 'use: npm run voice, npm run voice -- more, or npm run voice -- use NUMBER');
if (!work) {
  if (!what && now?.key === key && existsSync('voice/take.wav')) { say.done(`the voice of this script is already there: take ${now.take}, in voice/take.wav`); process.exit(0); }
  if (spawnSync('uv', ['--version']).status !== 0) say.stop('The program "uv" is missing; it runs the voice', 'install it with: curl -LsSf https://astral.sh/uv/install.sh | sh');
  await job('voice', 'tools/voice.mjs', ['--work', ...(what ? [what] : [])]); process.exit(0);
}

// ---- the work itself, in the background ------------------------------------------------------------------------------------------
const py = (script, list) => { if (!list.length) return; const r = spawnSync(...uv(`tools/voice/${script}`, ...list), { stdio: 'inherit', env: { ...process.env, LAUNCH_MODELS: CACHE, HF_HUB_OFFLINE: '1', HF_HUB_DISABLE_TELEMETRY: '1', TOKENIZERS_PARALLELISM: 'false', TRANSFORMERS_VERBOSITY: 'error', PYTHONWARNINGS: 'ignore' } }); if (cut(r)) say.stop('The voice was stopped from outside, most likely because the memory of this computer was full', 'close programs you do not need, then run the same command again. If it happens once more, put "voice": { "engine": "kokoro" } into film.json: that narrator needs very little memory'); if (r.status !== 0) say.stop(`tools/voice/${script} failed; its message is above`, engine.startsWith('qwen') && !script.startsWith('listen') ? 'if it ran out of memory or does not support this computer, put "voice": { "engine": "kokoro" } into film.json and run the same command again' : 'read the message above; without internet the first run cannot fetch its parts'); };
mkdirSync(dir, { recursive: true }); mkdirSync('data', { recursive: true }); writeFileSync('data/script.json', JSON.stringify({ name: `${film.name} ${film.end?.lines?.[0]?.say ?? ''}`, lines, style, pitch: engine === 'own' ? undefined : who?.pitch, small: (who ?? VOICES.documentary).small, tokens: Math.ceil((words / 1.5) * 12.5) + 200, takes: dir }, null, 1));
const listen = () => py('listen.py', readdirSync(dir).filter((f) => /^\w+\.wav$/.test(f) && !existsSync(`${dir}/${f.slice(0, -4)}.json`)).map((f) => `${dir}/${f}`));
if (engine === 'own') { execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', v.file, '-ac', '1', '-ar', '48000', `${dir}/own.wav`]); await getModels('whisper', 'dnsmos'); listen(); keep(takes()[0]); process.exit(0); }
console.log(`The narrator is ${engine === 'kokoro' ? 'Kokoro (small, runs anywhere)' : 'Qwen3-TTS (the voice of the original film)'}; ${lines.length} lines, ${words} words.`); await getModels('whisper', 'dnsmos', engine);
if (engine === 'qwen-mlx' && free() < 7.5) say.note(`the narrator needs about 7 GB of memory for a moment, and only ${Math.max(1, Math.round(free()))} are free. It still works, but the computer may get slow: close programs you do not need`);
const pool = [...new Set([...(v.seeds ?? []), ...(engine === 'kokoro' ? (who ?? VOICES.documentary).small.keys() : [...(who?.first ?? []), ...SEEDS])])], fresh = (n) => pool.filter((s) => !existsSync(`${dir}/${s}.wav`)).slice(0, n); let round = fresh(what === 'more' ? 3 : Math.max(0, 3 - takes().length));
for (let k = 0; k < 3; k++) { py(`${engine.replace('-', '_')}.py`, round); listen(); const best = takes()[0]; if (best && !best.wrong.length && best.score >= GOOD) break; round = fresh(3); if (!round.length) break; if (k < 2) console.log('  none of these is good enough yet; three more takes'); }
keep(takes().find((t) => !t.wrong.length) ?? takes()[0]);
