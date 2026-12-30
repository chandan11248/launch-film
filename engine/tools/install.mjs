// node tools/install.mjs: puts the kit into ~/.film and the command /film into every AI tool that is found on this computer;
// node tools/install.mjs opencode: only into this one, found or not (opencode, claude-code, cline, cursor; several are possible).
// Run it again after a change in the kit: it brings both up to date. Films that were made before stay as they are.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FROM = dirname(dirname(fileURLToPath(import.meta.url))), TO = process.env.FILM_HOME ?? join(homedir(), '.film'), stop = (what, fix) => { console.log(`\nSTOP  ${what}\n      FIX: ${fix}\n`); process.exit(1); };
const KNOWN = ['opencode', 'claude-code', 'cline', 'cursor'], only = process.argv.slice(2).map((x) => x.toLowerCase()), odd = only.filter((x) => !KNOWN.includes(x)); if (odd.length) stop(`There is no tool "${odd.join('", "')}" here`, `use one or more of: ${KNOWN.join(', ')}; or nothing, for all of them`);
const from = (f) => [join(FROM, f), join(FROM, '..', f)].find(existsSync), names = [...Object.keys(JSON.parse(readFileSync(join(FROM, 'tools/manifest.json'), 'utf8'))), 'tools/manifest.json'], gone = names.filter((f) => !from(f)); if (gone.length) stop(`Files of the kit are missing: ${gone.join(', ')}`, 'get the kit again and run this in its folder');
if (FROM !== TO) for (const f of [...names, ...(existsSync(join(FROM, 'package-lock.json')) ? ['package-lock.json'] : [])]) { mkdirSync(dirname(join(TO, f)), { recursive: true }); copyFileSync(from(f), join(TO, f)); }
console.log(`OK    the kit is in ${TO}`);
const run = (cmd, ...args) => spawnSync(cmd, args, { cwd: TO, stdio: 'inherit', shell: process.platform === 'win32', env: { ...process.env, LAUNCH_WAIT: '1800', LAUNCH_INSTALL: '1' } }).status === 0;
if (!run('npm', 'install', '--no-fund', '--no-audit', '--loglevel=error')) stop('npm install did not finish; its message is above', 'check the internet and run this again'); if (!run(process.execPath, 'tools/doctor.mjs')) stop('Something is missing on this computer; it stands above after MISS', 'do what stands after FIX, then run this again');

const command = readFileSync(join(TO, 'references/command.md'), 'utf8').split('\n---\n').slice(1).join('\n---\n').trim().replaceAll('FILM_HOME', TO), about = 'Makes a premium motion graphics film with voice, music and sound out of one sentence', H = homedir(), at = (...p) => join(H, ...p);
const TOOLS = [ // where each tool looks for commands, and how it writes the words that stand after the command
  ['OpenCode', at('.config/opencode'), 'commands/film.md', `---\ndescription: ${about}\nagent: build\n---\n\n${command}\n`], ['Claude Code', at('.claude'), 'commands/film.md', `---\ndescription: ${about}\nargument-hint: what the film should be about\n---\n\n${command}\n`],
  ['Cline', at('Documents/Cline'), 'Workflows/film.md', `# film: ${about}\n\n${command.replace('$ARGUMENTS', '(the wish is what the person wrote together with this command)')}\n`], ['Cursor', at('.cursor'), 'commands/film.md', `${command.replace('$ARGUMENTS', '(the wish is what the person wrote together with this command)')}\n`],
];
let n = 0; for (const [tool, folder, file, text] of TOOLS) { if (only.length ? !only.includes(tool.toLowerCase().replace(' ', '-')) : !existsSync(folder)) continue; const f = join(folder, file); if (existsSync(f) && !readFileSync(f, 'utf8').includes('tools/start.mjs')) { console.log(`note  ${tool} has a command /film of its own already, so it stays as it is: ${f}`); continue; } mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, text); n++; console.log(`OK    ${tool}: /film${tool === 'Cline' ? '.md' : ''}   (${f})`); }
console.log(n ? '\nOK    Write for example: /film the history of the bicycle\n      If the tool does not know /film yet, start it again.\n' : `\nnote  No AI tool with commands was found. Give this text to any AI that may run commands:\n\n${command}\n`);
