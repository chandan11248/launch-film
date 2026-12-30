// Finds a program the shell does not find, and the folder a command belongs to, so that a tool can propose the right line.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';

const out = (cmd, args, cwd) => (spawnSync(cmd, args, { cwd, encoding: 'utf8', timeout: 10000, stdio: ['ignore', 'pipe', 'ignore'] }).stdout ?? '').split('\n').map((x) => x.trim()).filter(Boolean);
/** The folder a program is in: the person's own shell may know it, or it is somewhere below the folder. */
export const whereIs = (program, folder) => {
  if (!/^[\w.+-]+$/.test(program)) return null; const file = out(process.env.SHELL ?? 'bash', ['-lc', `command -v ${program}`]).find((x) => x.startsWith('/')) ?? out('find', [resolve(folder), resolve('.'), '-maxdepth', '6', '-name', program, '(', '-type', 'f', '-o', '-type', 'l', ')', '-perm', '-u+x'])[0]; return file ? dirname(file) : null;
};
/** A path as one writes it from a folder: short when it lies below it, complete when not. */
export const from = (folder, path) => { const r = relative(resolve(folder), resolve(path)); return r.startsWith('..') ? resolve(path) : r || '.'; };
/** The same command, in the folder in which its files really are, with a program that is really there. Null when nothing better is known. */
export const repaired = (command, folder, others = []) => {
  const words = command.split(/\s+/), k = words.findIndex((w) => !/^\w+=/.test(w)); if (k < 0) return null; const program = words[k], files = words.slice(k + 1).filter((w) => /^[\w@+-][\w./@+-]*\.[a-z]\w{0,7}$/i.test(w) && !/^\w+:/.test(w));
  const found = files[0] ? out('find', ['.', '-maxdepth', '5', '-name', 'node_modules', '-prune', '-o', '-name', basename(files[0]), '-print']).filter((f) => f.endsWith(`/${files[0]}`)).map((f) => f.slice(0, -files[0].length - 1) || '.') : [], all = (d) => files.every((f) => existsSync(join(d, f)));
  const home = [folder, ...others, ...found].filter(Boolean).find((d) => existsSync(d) && all(d)); if (!home) return null; const there = program.includes('/') ? existsSync(resolve(home, program)) : out('sh', ['-c', `command -v ${program}`], home).length > 0, dir = there ? null : whereIs(basename(program), home); if (!there && !dir) return null;
  if (dir) words[k] = from(home, join(dir, basename(program))); const start = words.join(' '); return start === command && resolve(home) === resolve(folder) ? null : { folder: from('.', home), start };
};
