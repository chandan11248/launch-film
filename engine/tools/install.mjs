// node tools/install.mjs: puts the kit into ~/.film, and the skill "film" into the folders in which the AI tools of this computer
// look for skills. ~/.agents/skills is the folder that most of them share, so it is always filled: a tool that comes later finds
// it there. node tools/install.mjs opencode: only for this one, found or not (several are possible).
// Run it again after a change in the kit: it brings both up to date. Films that were made before stay as they are.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FROM = dirname(dirname(fileURLToPath(import.meta.url))), TO = process.env.FILM_HOME ?? join(homedir(), '.film'), stop = (what, fix) => { console.log(`\nSTOP  ${what}\n      FIX: ${fix}\n`); process.exit(1); };
const KNOWN = ['opencode', 'claude-code', 'cline', 'antigravity', 'codex', 'cursor', 'gemini', 'copilot', 'shared'], only = process.argv.slice(2).map((x) => x.toLowerCase()), odd = only.filter((x) => !KNOWN.includes(x)); if (odd.length) stop(`There is no tool "${odd.join('", "')}" here`, `use one or more of: ${KNOWN.join(', ')}; or nothing, for all of them`);
const from = (f) => [join(FROM, f), join(FROM, '..', f)].find(existsSync), names = [...Object.keys(JSON.parse(readFileSync(join(FROM, 'tools/manifest.json'), 'utf8'))), 'tools/manifest.json'], gone = names.filter((f) => !from(f)); if (gone.length) stop(`Files of the kit are missing: ${gone.join(', ')}`, 'get the kit again and run this in its folder');
if (FROM !== TO) for (const f of [...names, ...(existsSync(join(FROM, 'package-lock.json')) ? ['package-lock.json'] : [])]) { mkdirSync(dirname(join(TO, f)), { recursive: true }); copyFileSync(from(f), join(TO, f)); }
console.log(`OK    the kit is in ${TO}`);
const run = (cmd, ...args) => spawnSync(cmd, args, { cwd: TO, stdio: 'inherit', shell: process.platform === 'win32', env: { ...process.env, LAUNCH_WAIT: '1800', LAUNCH_INSTALL: '1' } }).status === 0;
if (!run('npm', 'install', '--no-fund', '--no-audit', '--loglevel=error')) stop('npm install did not finish; its message is above', 'check the internet and run this again'); if (!run(process.execPath, 'tools/doctor.mjs')) stop('Something is missing on this computer; it stands above after MISS', 'do what stands after FIX, then run this again');

/** By this text a tool knows when to take the skill: at most 1024 letters, and no colon in it. */
const WHEN = 'Makes a finished, premium motion graphics film (MP4, 1920x1080, 60 fps, 35 to 80 seconds) out of one sentence, about anything, be it a story or a tale, true or made up, the history of something, a launch, an explainer, a comparison, a year in numbers, an invitation, a portrait, a poem, a greeting, an advertisement, or an app of the person with its real screens. With real 3D scenes, words that slide up one after another, real pictures, a narrator, music and sound effects. No key, no account, no animation code to write, because a program on this computer leads through every step. Use it whenever somebody wants a video, film, clip, trailer, teaser, promo, explainer or motion graphics, for example "make a video about ...", "tell the story of ... as a film", "a launch film for ...", and also when they want such a film changed.';
const command = readFileSync(join(TO, 'references/command.md'), 'utf8').split('\n---\n').slice(1).join('\n---\n').trim().replaceAll('FILM_HOME', TO), H = homedir(), at = (...p) => join(H, ...p), ours = (f) => readFileSync(f, 'utf8').includes('tools/start.mjs');
const skill = `---\nname: film\ndescription: ${WHEN}\n---\n\n${command.replace('$ARGUMENTS', '(What the person wrote together with this command. If there was no command: what they asked for in this conversation, in their own words.)')}\n`;
const PLACES = [ // name, the folder that shows that the tool is here, the file, its text, what is printed
  ['shared', at(), '.agents/skills/film/SKILL.md', skill, 'every tool that reads the shared folder (Codex, Cursor, Gemini CLI, Copilot and many more)'], ['claude-code', at('.claude'), 'skills/film/SKILL.md', skill, 'Claude Code: /film'], ['cline', at('.cline'), 'skills/film/SKILL.md', skill, 'Cline: /film'],
  ['antigravity', at('.gemini/config'), 'skills/film/SKILL.md', skill, 'Antigravity: /film'], ['opencode', at('.config/opencode'), 'commands/film.md', `---\ndescription: Makes a premium motion graphics film with voice, music and sound out of one sentence\nagent: build\n---\n\n${command}\n`, 'OpenCode: /film'],
], OWN = ['claude-code', 'cline', 'antigravity', 'opencode'], wanted = new Set(only.map((x) => (OWN.includes(x) ? x : 'shared')));
for (const [name, folder, file, text, what] of PLACES) { if (only.length ? !wanted.has(name) : !existsSync(folder)) continue; const f = join(folder, file); if (existsSync(f) && !ours(f)) { console.log(`note  there is another "film" already, so it stays as it is: ${f}`); continue; } mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, text); console.log(`OK    ${what}\n      ${f}`); }
if (!only.length) for (const f of [at('.claude/commands/film.md'), at('.cursor/commands/film.md'), at('Documents/Cline/Workflows/film.md')]) if (existsSync(f) && ours(f)) rmSync(f); // version 1.0 put it there, and it would stand in the list twice
console.log('\nOK    Write for example: /film the history of the bicycle\n      Or just say it: "make a film about the history of the bicycle". (In Codex: $film the history of the bicycle)\n      If a tool does not know it yet, start it again.\n');
