// Python with its packages, through uv. What is on this computer already is used without asking the internet: that is faster,
// and it works when the internet is slow or gone. Several versions of uv can be installed, and each keeps packages of its own.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { delimiter, join } from 'node:path';
import './say.mjs'; // adds our own folder to PATH

const all = () => [...new Set(process.env.PATH.split(delimiter).map((d) => join(d, process.platform === 'win32' ? 'uv.exe' : 'uv')))].filter(existsSync);
/** What to start for a script of the kit: [program, arguments]. */
export const uv = (script, ...args) => {
  const ready = all().find((u) => spawnSync(u, ['sync', '--script', script, '--offline', '-q'], { stdio: 'ignore' }).status === 0);
  if (!ready) console.log(`      fetching the Python parts for ${script} (only the first time; with a slow internet this takes some minutes)`);
  return [ready ?? 'uv', ['run', ...(ready ? ['--offline'] : []), '--no-project', '-q', script, ...args.map(String)]];
};
/** Whether a program was stopped from outside. That is what the system does when the memory is full. */
export const cut = (r) => !!r.signal || r.status > 128;
