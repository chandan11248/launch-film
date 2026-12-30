// How the tools talk: what happened, and what to do next. No tool ever ends in a bare stack trace.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { delimiter, join } from 'node:path';
/** Where models and helper programs are kept: outside the project, shared by all films. Delete it to free the space. */
export const CACHE = process.env.LAUNCH_FILM_CACHE ?? join(homedir(), '.cache', 'launch-film');
process.env.PATH = [process.env.PATH, join(homedir(), '.local', 'bin'), join(CACHE, 'bin')].join(delimiter);
/** How often in a row the tools have stopped for exactly this reason: what did not help once will not help the second time. */
const times = (what) => { try { const f = 'data/stop.json', last = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}, n = last.what === what ? last.n + 1 : 1; mkdirSync('data', { recursive: true }); writeFileSync(f, JSON.stringify({ what, n })); return n; } catch { return 1; } };
export const say = {
  stop: (what, fix, run) => { const n = times(what); console.log(`\nSTOP  ${what}\n      FIX: ${fix}${run ? `\n      or run: ${run}` : ''}${n > 1 ? `\n      ${n} TIMES NOW for exactly this reason. What you did in between did not help, so do not do it again: do what stands after FIX in another way${n > 2 ? ', or show this message to the person' : ''}.` : ''}\n`); process.exit(1); },
  done: (what) => console.log(`OK    ${what}`),
  note: (what) => console.log(`note  ${what}`),
};
/** A part of a guide, from one text to another. It is printed where it is needed, so that nobody has to look for it. */
export const page = (file, from = '', to) => { const s = readFileSync(file, 'utf8'), a = s.indexOf(from), b = to ? s.indexOf(to, a + 1) : -1; if (a < 0) throw new Error(`${file} has no "${from}"`); return s.slice(a, b < 0 ? undefined : b).trim(); };
/** A file an earlier step makes. */
export const need = (file, step) => { if (!existsSync(file)) say.stop(`${file} does not exist yet`, `run first: ${step}`); };
process.on('uncaughtException', (e) => say.stop(`Something unexpected happened: ${String(e.message ?? e).split('\n').slice(0, 6).join('\n      ')}`, 'read the message above; if it names a file you wrote, correct that file. Otherwise run: npm run doctor'));
process.on('unhandledRejection', (e) => { throw e; });
