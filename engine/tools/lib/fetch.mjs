// Downloads big files in pieces, several at once, and goes on after an interruption. Every file is checked at the end.
import { createHash } from 'node:crypto';
import { closeSync, createReadStream, existsSync, mkdirSync, openSync, readFileSync, renameSync, rmSync, statfsSync, statSync, writeFileSync, writeSync } from 'node:fs';
import { dirname } from 'node:path';
import { say } from './say.mjs';

const PIECE = 4 << 20, AT_ONCE = 8, QUIET = 30000, MB = 1e6, sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const sum = (f) => new Promise((ok, no) => { const h = createHash('sha256'); createReadStream(f, { highWaterMark: 1 << 22 }).on('data', (d) => h.update(d)).on('end', () => ok(h.digest('hex'))).on('error', no); });
const have = (f) => existsSync(f.to) && statSync(f.to).size === f.size;

/** files: [{ url, to, size, sha256? }]. Prints how far it is every 15 seconds. */
export const fetchAll = async (title, files) => {
  const todo = files.filter((f) => !have(f)); if (!todo.length) return; for (const f of todo) mkdirSync(dirname(f.to), { recursive: true });
  const total = todo.reduce((n, f) => n + f.size, 0), disk = statfsSync(dirname(todo[0].to)), free = disk.bavail * disk.bsize; if (free < total * 1.15 + 5e8) say.stop(`${title} needs ${(total / 1e9).toFixed(1)} GB, but only ${(free / 1e9).toFixed(1)} GB of the disk is free`, 'free some space on the disk, then run the same command again');
  const jobs = [], open = new Map(); let got = 0, trouble = '';
  for (const f of todo) { const n = Math.max(1, Math.ceil(f.size / PIECE)), note = `${f.to}.part.json`; let done = []; if (existsSync(note) && existsSync(`${f.to}.part`)) try { done = JSON.parse(readFileSync(note, 'utf8')); } catch {} f.done = new Set(done); f.left = n - f.done.size; open.set(f, openSync(`${f.to}.part`, existsSync(`${f.to}.part`) ? 'r+' : 'w+')); for (let i = 0; i < n; i++) { const len = Math.min(PIECE, f.size - i * PIECE); if (f.done.has(i)) got += len; else jobs.push({ f, i, len }); } }
  const start = Date.now(), before = got; let told = start - 9000; const tell = () => { const s = (Date.now() - start) / 1000, v = (got - before) / Math.max(1, s), left = (total - got) / Math.max(1, v); console.log(`  ${title}: ${Math.round(got / MB)} of ${Math.round(total / MB)} MB, ${(v / MB).toFixed(1)} MB a second${left > 5 ? `, about ${left > 90 ? `${Math.round(left / 60)} minutes` : `${Math.round(left)} seconds`} left` : ''}`); };
  const piece = async ({ f, i, len }) => {
    let at = 0; for (let tries = 0; at < len; ) {
      const stop = new AbortController(); let t = setTimeout(() => stop.abort(), QUIET);
      try {
        const from = i * PIECE + at, r = await fetch(f.url, { signal: stop.signal, headers: f.size > PIECE ? { range: `bytes=${from}-${i * PIECE + len - 1}` } : {} }); if (!r.ok || (f.size > PIECE && r.status !== 206)) throw new Error(`the server answers ${r.status}`);
        if (f.size <= PIECE) at = 0; for await (const b of r.body) { clearTimeout(t); t = setTimeout(() => stop.abort(), QUIET); const n = Math.min(b.length, len - at); writeSync(open.get(f), b, 0, n, i * PIECE + at); at += n; got += n; tries = 0; if (Date.now() - told > 15000) { told = Date.now(); tell(); } if (at >= len) break; }
        if (at < len && f.size <= PIECE) throw new Error('the file is shorter than expected');
      } catch (e) { trouble = e.message; if (++tries > 7) throw new Error(`${f.url} (${e.message})`); if (f.size <= PIECE) { got -= at; at = 0; } await sleep(700 * 2 ** Math.min(5, tries)); } finally { clearTimeout(t); }
    }
    f.done.add(i); f.left--; writeFileSync(`${f.to}.part.json`, JSON.stringify([...f.done]));
  };
  try { await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (jobs.length) await piece(jobs.shift()); })); } catch (e) { for (const h of open.values()) closeSync(h); say.stop(`${title} could not be downloaded: ${e.message}${trouble && !e.message.includes(trouble) ? ` (${trouble})` : ''}`, 'check the internet connection, then run the same command again; it goes on where it stopped'); }
  for (const [f, h] of open) { closeSync(h); const ok = statSync(`${f.to}.part`).size === f.size && (!f.sha256 || (await sum(`${f.to}.part`)) === f.sha256); rmSync(`${f.to}.part.json`, { force: true }); if (!ok) { rmSync(`${f.to}.part`, { force: true }); say.stop(`${f.url} arrived damaged or has been changed`, 'run the same command again. If it happens twice, the file on the server is no longer the one this kit was tested with'); } renameSync(`${f.to}.part`, f.to); }
  if (total > 2e7) tell();
};
