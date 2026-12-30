// Slow work runs by itself in the background, so no time limit of a terminal or an AI can cut it off. The command that
// started it shows its progress for a while; run the same command again to go on watching, or to pick up after a stop.
import { spawn } from 'node:child_process';
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, rmSync, statSync, utimesSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CACHE } from './say.mjs';

const SELF = fileURLToPath(import.meta.url), WAIT = +(process.env.LAUNCH_WAIT ?? 95), sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
let tick = Date.now(), lost = 0; const beat = () => { const d = Date.now() - tick; if (d > 15000) lost += d; tick = Date.now(); }; setInterval(beat, 1000).unref();
/** How many minutes the computer has slept since this program began: a closed laptop stops everything, but not the clock. */
export const asleep = () => { beat(); return Math.ceil(lost / 60000); };
/** Runs `node script args` as job `name`. Returns true when it is finished; ends the program when it needs more time or failed. */
export const job = async (name, script, args = []) => {
  mkdirSync('data/jobs', { recursive: true }); const f = (x) => `data/jobs/${name}.${x}`, key = JSON.stringify([script, args]);
  const last = existsSync(f('json')) ? JSON.parse(readFileSync(f('json'), 'utf8')) : null, running = last && !existsSync(f('exit')) && alive(last.pid);
  if (running && last.key !== key) { console.log(`Another "${name}" is still working; this command waits for it.`); }
  if (!running) { for (const x of ['exit', 'log']) rmSync(f(x), { force: true }); const log = openSync(f('log'), 'a'), p = spawn(process.execPath, [SELF, name, script, ...args], { detached: true, stdio: ['ignore', log, log], windowsHide: true }); closeSync(log); writeFileSync(f('json'), JSON.stringify({ pid: p.pid, key })); p.unref(); }
  let seen = running ? Math.max(0, statSync(f('log')).size - 400) : 0; const end = Date.now() + WAIT * 1000;
  const show = () => { if (!existsSync(f('log'))) return; const b = readFileSync(f('log')); if (b.length > seen) { process.stdout.write(b.subarray(seen)); seen = b.length; } };
  const { pid } = JSON.parse(readFileSync(f('json'), 'utf8'));
  while (Date.now() < end) { await sleep(300); show(); if (existsSync(f('exit'))) { show(); const code = +readFileSync(f('exit'), 'utf8'); rmSync(f('json'), { force: true }); if (code) process.exit(code); rmSync('data/stop.json', { force: true }); return true; } if (!alive(pid)) { await sleep(500); if (!existsSync(f('exit'))) { console.log(`\nSTOP  The work on "${name}" was interrupted\n      FIX: run the same command again; it goes on where it stopped\n`); process.exit(1); } } }
  console.log(`\nNOT DONE YET  "${name}" keeps working by itself. Run the same command again to see how far it is. Do not start anything else with it.`); process.exit(0);
};
/** Two films at work at once would need more memory than most computers have, so the second one waits until the first is done. */
const turn = async () => { const busy = join(CACHE, 'at-work'); let seen = 0, still = 0, told = false; mkdirSync(CACHE, { recursive: true });
  for (;;) { try { writeFileSync(busy, process.cwd(), { flag: 'wx' }); break; } catch (e) { if (e.code !== 'EEXIST') return; }
    const at = statSync(busy, { throwIfNoEntry: false })?.mtimeMs ?? 0; still = at === seen ? still + 1 : 0; seen = at; if (still > 15) rmSync(busy, { force: true }); // nobody has touched it for half a minute: its owner was cut off
    if (!told) console.log('Another film is at work on this computer right now. This one waits until it is its turn'); told = true; await sleep(2000); }
  setInterval(() => { try { utimesSync(busy, new Date(), new Date()); } catch { /* somebody has deleted it */ } }, 5000).unref(); process.on('exit', () => rmSync(busy, { force: true })); };
if (process.argv[1] === SELF) { const [, , name, script, ...args] = process.argv; if (name !== 'doctor') await turn(); const p = spawn(process.execPath, [script, ...args], { stdio: 'inherit' }); p.on('exit', (c) => { const m = asleep(); if (m && c) console.log(`note  the computer was asleep for ${m} minute${m > 1 ? 's' : ''} in between, and that can be the only reason. Keep it open and plugged in, then run the same command again\n`); writeFileSync(`data/jobs/${name}.exit`, `${c ?? 1}`); });
  if (process.platform === 'darwin') spawn('caffeinate', ['-i', '-w', `${p.pid}`], { stdio: 'ignore' }).on('error', () => {}); } // a Mac on battery would fall asleep in the middle of the work
