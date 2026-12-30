// npm run record [-- NAME ...]: types the steps of terminal.json into a real shell, like a person would, and keeps every
// state its screen goes through, cell by cell, with the real times. Nothing is acted: what is not printed is not in the film.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { userInfo } from 'node:os';
import { basename, relative, resolve } from 'node:path';
import xterm from '@xterm/headless';
import { misformed } from './lib/form.mjs';
import { asleep, job } from './lib/job.mjs';
import { readJson } from './lib/json.mjs';
import { remember } from './lib/key.mjs';
import { command } from './lib/place.mjs';
import { leaks } from './lib/private.mjs';
import { need, say } from './lib/say.mjs';
import { whereIs } from './lib/where.mjs';

const COLS = 96, ROWS = 46; // the film's camera moves are made for this size
const KEYS = { enter: '\r', escape: '\x1b', tab: '\t', space: ' ', backspace: '\x7f', up: '\x1b[A', down: '\x1b[B', right: '\x1b[C', left: '\x1b[D', 'ctrl-c': '\x03', 'ctrl-d': '\x04', 'ctrl-l': '\x0c', 'ctrl-u': '\x15' };
need('terminal.json', 'npm run next');
const args = process.argv.slice(2); if (args[0] !== '--work') { await job('record', 'tools/record.mjs', ['--work', ...args]); process.exit(0); } // the program may think for minutes
const { value: all, wrong } = readJson('terminal.json'); if (wrong) say.stop(wrong, 'correct this line'); const shape = misformed('terminal.json', all); if (shape) { console.log(shape); process.exit(1); }
const names = args.length > 1 ? args.slice(1) : Object.keys(all);
if (process.platform === 'win32') say.stop('Recording a terminal needs macOS or Linux', 'on Windows, do this whole project inside WSL (Ubuntu): run "wsl --install" once, open Ubuntu, and work there');
const py = spawnSync('python3', ['-c', 'import pty'], { stdio: 'ignore' }).status === 0 ? ['python3'] : ['uv', 'run', '--quiet', '--no-project'];
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));

// ---- the exact screen as rows of styled runs -------------------------------------------------------------------------------
const PAL = ['#0e0e0d', '#ec928b', '#93c99d', '#e3b46c', '#a3b8e6', '#c9a3d8', '#8fc7c9', '#bdbbb3', '#8d8b84', '#f2a9a2', '#a9dab3', '#f0c988', '#bccdf2', '#dbbde6', '#a9dcde', '#edece7'];
const two = (x) => x.toString(16).padStart(2, '0'), c256 = (n) => { if (n < 16) return PAL[n]; if (n > 231) return '#' + two(8 + (n - 232) * 10).repeat(3); n -= 16; const f = (x) => (x ? 55 + x * 40 : 0); return '#' + two(f(Math.floor(n / 36))) + two(f(Math.floor(n / 6) % 6)) + two(f(n % 6)); };
const recorder = (term) => {
  const styles = [], sid = new Map(), pool = [], rid = new Map(), id = (list, map, v) => { const k = JSON.stringify(v); if (!map.has(k)) { map.set(k, list.length); list.push(v); } return map.get(k); };
  const color = (c, fg) => { const v = fg ? c.getFgColor() : c.getBgColor(); return (fg ? c.isFgRGB() : c.isBgRGB()) ? '#' + v.toString(16).padStart(6, '0') : (fg ? c.isFgPalette() : c.isBgPalette()) ? c256(v) : null; };
  const rows = () => { const b = term.buffer.active; return Array.from({ length: ROWS }, (_, y) => {
    const line = b.getLine(b.viewportY + y), runs = []; let cur = null;
    for (let x = 0; x < COLS; x++) {
      const c = line?.getCell(x); if (!c || c.getWidth() === 0) { cur = null; continue; } let fg = color(c, true), bg = color(c, false); if (c.isInverse()) [fg, bg] = [bg ?? '#0e0e0d', fg ?? '#edece7'];
      const s = id(styles, sid, [fg, bg, c.isBold() ? 1 : 0, c.isDim() ? 1 : 0, c.isItalic() ? 1 : 0, c.isUnderline() ? 1 : 0]), ch = c.isInvisible() ? ' ' : c.getChars() || ' '; if (cur && cur[1] === s && [...ch].length === 1) cur[2] += ch; else runs.push((cur = [x, s, ch])); if ([...ch].length > 1) cur = null;
    }
    while (runs.length && !runs[runs.length - 1][2].trim() && !styles[runs[runs.length - 1][1]][1]) runs.pop(); return id(pool, rid, runs);
  }); };
  return { styles, pool, rows, text: () => rows().map((r) => { const a = new Array(COLS).fill(' '); for (const [x, , s] of pool[r]) [...s].forEach((ch, i) => { a[x + i] = ch; }); return a.join('').trimEnd(); }) };
};

/** What can serve as "until": a text from the last printed rows that is there only once, without digits, because they may change every time. */
const proof = (rows) => {
  const real = (x) => (x.match(/[a-z]/gi) ?? []).length > 3, all = rows.join('\n'), parts = [...rows].reverse().flatMap((r) => r.trim().split(/\s{2,}/).sort((a, b) => b.length - a.length)).filter(real);
  let s = parts.flatMap((x) => x.split(/\d[\d.,:]*/)).map((x) => x.trim()).find((x) => real(x) && all.split(x).length === 2) ?? parts[0]; while (s?.length > 44 && s.includes(' ')) s = s.slice(0, s.lastIndexOf(' ')); return s?.slice(0, 60);
};

const record = async (name) => {
  const job = all[name]; if (!job) say.stop(`terminal.json has no recording "${name}"`, `it has: ${Object.keys(all).join(', ')}`); if (!job.steps.length) say.stop(`"${name}" has no steps`, 'add "steps": [{"type": "your command", "until": "text that shows it is ready"}]');
  job.steps.forEach((s, i) => { if (s.type === undefined && s.paste === undefined && !s.key && !s.wait) say.stop(`"${name}" step ${i + 1} does nothing`, 'every step needs "type" (text to type), "paste", "key" (e.g. "ctrl-c") or "wait" (seconds)'); if (s.key && !KEYS[s.key]) say.stop(`"${name}" step ${i + 1}: the key "${s.key}" is unknown`, `use one of: ${Object.keys(KEYS).join(', ')}`); });
  const folder = resolve(job.folder ?? '.'); if (!existsSync(folder) || !statSync(folder).isDirectory()) say.stop(`The folder ${folder} does not exist`, `correct "folder" of "${name}" in terminal.json. It is seen from ${resolve('.')}`);
  const title = (f) => (existsSync(f) ? readJson(f).value?.name : undefined), mine = title('film.json'); if (job.prompt && mine && mine !== title('film.example.json') && job.prompt === Object.values(readJson('terminal.example.json').value ?? {})[0]?.prompt) say.stop(`"${name}": "prompt" is still "${job.prompt}", the folder of the example`, 'write a short folder name that fits your product; it stands before every command in the film', command(`${name}.prompt`, `~/${(job.folder && resolve(job.folder) !== resolve('.') ? basename(folder) : mine).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'demo'} $`, 'terminal.json'));
  const env = { ...process.env, TERM: 'xterm-256color', COLORTERM: 'truecolor', LANG: process.env.LANG?.includes('UTF') ? process.env.LANG : process.platform === 'darwin' ? 'en_US.UTF-8' : 'C.UTF-8', COLUMNS: `${COLS}`, LINES: `${ROWS}`, HISTFILE: '/dev/null', BASH_SILENCE_DEPRECATION_WARNING: '1', PROMPT_COMMAND: '', LC_MESSAGES: 'C', ...(job.env ?? {}) }; delete env.NO_COLOR; delete env.CI; for (const k of Object.keys(env)) if (/^(CLAUDE|npm_|INIT_CWD|NODE_OPTIONS)/.test(k)) delete env[k];
  const [where, sign] = (job.prompt ?? '$').trim().match(/^(.*?)\s*([$%>❯#]?)$/).slice(1); env.PS1 = `\\[${' '.repeat(COLS - 1)}\\r\\]${where ? `\\[\\e[90m\\]${where}\\[\\e[0m\\] ` : ''}${sign || '$'} `; /* the blanks wrap when the last output had no line end, so the prompt always begins a new row */ const sayPrompt = `${where ? `${where} ` : ''}${sign || '$'}`;
  const term = new xterm.Terminal({ cols: COLS, rows: ROWS, allowProposedApi: true, scrollback: 5000 }), rec = recorder(term), shell = spawn(py[0], [...py.slice(1), 'tools/lib/terminal.py', `${COLS}`, `${ROWS}`, folder, 'bash', '--noprofile', '--norc', '-i'], { env, stdio: ['pipe', 'pipe', 'inherit'] });
  let t0 = Date.now(), frames = [], inputs = [], lastKey = '', lastOut = Date.now(), over = false, busy = Promise.resolve(); const now = () => (Date.now() - t0) / 1000, send = (s) => shell.stdin.write(s);
  term.onData(send); // the emulator answers what programs ask a terminal
  shell.stdin.on('error', () => {}); shell.on('exit', () => { over = true; });
  shell.stdout.on('data', (d) => { const at = now(); lastOut = Date.now(); const s = d.toString('latin1'); if (s.includes('\x1b]11;?')) send('\x1b]11;rgb:0e0e/0e0e/0d0d\x07'); if (s.includes('\x1b]10;?')) send('\x1b]10;rgb:eded/ecec/e7e7\x07');
    busy = busy.then(() => new Promise((ok) => term.write(d, () => { const r = rec.rows(), b = term.buffer.active, c = [Math.min(COLS - 1, b.cursorX), b.cursorY], k = `${r}|${c}`; if (k !== lastKey) { lastKey = k; const f = frames[frames.length - 1], t = +Math.max(0, at).toFixed(4); if (f && t - f.t < 0.012) Object.assign(f, { r, c }); else frames.push({ t, r, c }); } ok(); }))); });
  const quiet = async (ms, limit) => { const end = Date.now() + limit; while (!over && Date.now() < end && Date.now() - lastOut < ms) await sleep(30); await busy; };
  await quiet(400, 8000); const failed = []; for (const c of job.setup ?? []) { send(`${c}\r`); await sleep(150); await quiet(700, 60000); send('echo "[setup $?]"\r'); await sleep(80); await quiet(200, 3000); const x = rec.text().filter(Boolean), i = x.findLastIndex((l) => /^\[setup \d+\]$/.test(l)); if (i > 0 && x[i] !== '[setup 0]') { failed.push(c); say.note(`the command ${JSON.stringify(c)} in "setup" of "${name}" failed: ${x.slice(0, i - 1).slice(-1)[0] ?? ''}`); } } send('clear\r'); await sleep(200); await quiet(400, 4000); if (over) say.stop('The shell ended before the recording began', `look at "setup" of "${name}" in terminal.json: one of its commands closes the shell`);
  t0 = Date.now(); frames = [{ t: 0, r: rec.rows(), c: [term.buffer.active.cursorX, term.buffer.active.cursorY] }]; lastKey = ''; await sleep(900);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, steps = [], shown = [];
  for (const [i, s] of job.steps.entries()) {
    if (over) say.stop(`The shell was closed before step ${i + 1} of "${name}"`, 'a step must not end the shell; leave "exit" out');
    if (s.wait) { await sleep(s.wait * 1000); if (s.type === undefined && s.paste === undefined && !s.key) continue; }
    if (s.key) { inputs.push([+now().toFixed(4), KEYS[s.key]]); send(KEYS[s.key]); await sleep(200); await quiet(600, 5000); continue; }
    if (s.clear) { send('\x0c'); await sleep(150); await quiet(300, 3000); }
    const type = +now().toFixed(4); for (const ch of s.type ?? '') { inputs.push([+now().toFixed(4), ch]); send(ch); await sleep((1000 / (s.speed ?? 16)) * (0.6 + 0.85 * rnd()) * (ch === ' ' ? 1.7 : 1)); }
    if (s.paste) { await sleep(350); inputs.push([+now().toFixed(4), s.paste]); const wrapped = term.modes.bracketedPasteMode; send(wrapped ? `\x1b[200~${s.paste}\x1b[201~` : s.paste); await sleep(250); }
    await sleep(480); await busy; const before = rec.text().join('\n'), enter = +now().toFixed(4); inputs.push([enter, '\r']); if (s.enter !== false) send('\r');
    const limit = Date.now() + (s.timeout ?? 60) * 1000, holds = () => { const x = rec.text().join('\n'); return x.includes(s.until) && (x.split(s.until).length > before.split(s.until).length || !before.includes(s.until)); };
    const fresh = () => { const x = rec.text(), old = new Set(before.split('\n')); return x.filter((l) => l && !old.has(l) && l.trim() !== sayPrompt); }, back = () => !/&\s*$/.test(s.type ?? '') && rec.text()[term.buffer.active.cursorY]?.trim() === sayPrompt && Date.now() - lastOut > 1500; // the prompt is back: nothing more will come
    if (s.enter !== false) { await sleep(300); await busy; const no = fresh().map((l) => /^bash: (?:line \d+: )?(.+?): (command not found|No such file or directory|Permission denied)/.exec(l)).find(Boolean); if (no && (s.type ?? s.paste).includes(no[1])) { const dir = no[2] === 'command not found' && whereIs(no[1], folder), near = dir && relative(folder, dir), at = dir && (near.startsWith('..') ? dir : `$PWD/${near}`) /* as in the example */; say.stop(`"${name}" step ${i + 1}: the terminal says "${no[1]}: ${no[2]}"`, at ? `the program is in ${dir}. Add this folder in "setup" of "${name}" in terminal.json: "export PATH=\\"${at}:$PATH\\""` : no[2] === 'command not found' ? `the shell starts clean, without personal settings. Add the folder of the program in "setup" of "${name}" in terminal.json: "export PATH=\\"/full/path/bin:$PATH\\""` : `correct "type" in terminal.json. The shell starts in ${folder}`, at ? command(`${name}.setup`, [`export PATH="${at}:$PATH"`, ...(job.setup ?? []).filter((x) => !failed.includes(x))], 'terminal.json') : undefined); } }
    if (s.until) { while (!over && Date.now() < limit) { await busy; if (holds() || back()) break; await sleep(60); } if (!holds()) { const rows = fresh(), p = proof(rows); console.log(rec.text().filter(Boolean).map((l) => `   | ${l}`).join('\n')); say.stop(`"${name}" step ${i + 1}: "${s.until}" was not printed${back() ? ', and the command has finished' : ` within ${s.timeout ?? 60} seconds`}. The screen above is what was there instead`, 'copy "until" from what the program really prints (one row, letter by letter), or correct the command, or give a longer "timeout"', p ? command(`${name}.${i + 1}.until`, p, 'terminal.json') : undefined); } }
    const seen = now(); await quiet((s.quiet ?? 1.2) * 1000, s.until ? 5000 : Math.max(5000, limit - Date.now())); const last = frames[frames.length - 1].t; steps.push({ type, enter, seen: +seen.toFixed(3), settled: +Math.max(enter + 0.05, last).toFixed(3) }); shown.push(rec.text()); await sleep(s.enter === false ? 200 : 700);
  }
  await busy; shell.stdin.end(); setTimeout(() => shell.kill('SIGKILL'), 1500).unref(); if (asleep()) say.stop('The computer fell asleep during the recording, so the recording has a hole. It was not saved', 'keep the computer open and plugged in, then run the same command again');
  const flat = rec.pool.map((r) => r.map((x) => x[2]).join('')).join('\n') + '\n' + job.steps.map((s) => `${s.type ?? ''}${s.paste ?? ''}`).join('\n'), bad = leaks(flat, job.allow);
  if (bad.length) say.stop(`The recording "${name}" shows ${bad.map((b) => `${b.what} (${b.found})`).join(', ')}, which everybody would see in the film. It was not saved`, `for a home folder: copy what the command needs to a neutral folder such as /tmp/demo and set "folder": "/tmp/demo". For a key or an address: use example data. If it is meant to be public, add it to "allow": ["..."] of "${name}"`);
  const me = userInfo().username; if (me.length > 3 && new RegExp(`\\b${me.replace(/\W/g, '.')}\\b`).test(flat)) say.note(`"${name}" shows the word "${me}", which is the user name on this computer. If that is not wanted, use a command that does not print it`);
  mkdirSync('public/casts', { recursive: true }); const file = `public/casts/${name}.json`; writeFileSync(file, JSON.stringify({ cols: COLS, rows: ROWS, styles: rec.styles, pool: rec.pool, frames, inputs, steps })); remember('terminal.json', all, name);
  console.log(`\n${file}: ${frames.length} states in ${now().toFixed(1)} s, ${steps.length} typed command${steps.length === 1 ? '' : 's'}`);
  steps.forEach((s, i) => { console.log(`\n--- the screen after command ${i + 1} ("${`${job.steps.filter((x) => x.type !== undefined || x.paste !== undefined)[i].type ?? ''}`.slice(0, 60)}"), done ${(s.settled - s.enter).toFixed(1)} s after Enter. Copy the words for "text" of a "mark" from here:`); console.log(shown[i].map((l, y) => (l ? `${String(y).padStart(3)} | ${l}` : '')).filter(Boolean).join('\n')); });
};
for (const n of names) await record(n);
say.done(`recorded: ${names.join(', ')}`); process.exit(0);
