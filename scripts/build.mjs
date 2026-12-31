// node scripts/build.mjs: after a change in the engine or the texts, run this once. It writes the fingerprints of the kit
// (engine/tools/manifest.json) and MEGAPROMPT.md, the whole skill in one file, and proves that it unpacks to the same files.
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = join(dirname(fileURLToPath(import.meta.url)), '..'); process.chdir(HOME);
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.name.startsWith('__') || e.name === '.DS_Store' ? [] : e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const kit = ['.npmrc', '.gitignore', 'package.json', 'tsconfig.json', 'film.example.json', 'terminal.example.json', 'shots.example.json', ...['src', 'tools', 'sample/demo/stillup', 'sample/stillup.mjs'].flatMap((f) => (statSync(join('engine', f)).isDirectory() ? walk(join('engine', f)).map((x) => x.slice(7)) : [f]))].filter((f) => f !== 'tools/manifest.json').sort();
const print = (f) => createHash('sha256').update(readFileSync(f, 'utf8')).digest('hex').slice(0, 16);
for (const f of [...kit.map((f) => join('engine', f)), ...walk('references'), 'SKILL.md']) { const s = readFileSync(f, 'utf8'); if (s.includes('\r')) throw new Error(`${f} has Windows line ends`); if (!s.endsWith('\n')) throw new Error(`${f} does not end with a line end`); if (/^=====(FILE|END)/m.test(s)) throw new Error(`${f} holds a line that looks like a mark of the megaprompt`); }
writeFileSync('engine/tools/manifest.json', `${JSON.stringify(Object.fromEntries([...kit.map((f) => [f, print(join('engine', f))]), ...walk('references').sort().map((f) => [f, print(f)])]), null, 1)}\n`);

const files = [...walk('references').sort().map((f) => [f, f]), ...[...kit, 'tools/manifest.json'].map((f) => [f, join('engine', f)])], skill = readFileSync('SKILL.md', 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '').trim();
const TOP = 80; // so many lines are for the AI; the program follows after them
const setup = `Run these commands in the folder in which this file is, one after the other. The first one takes the program out of this file, checks it, and puts it into this same folder:

\`\`\`
sed -n '/UNPACK:BEGIN$/,/UNPACK:END$/p' MEGAPROMPT.md > unpack.mjs && node unpack.mjs MEGAPROMPT.md
npm install
npm run doctor
\`\`\`

The first one must answer \`OK    ${files.length} files unpacked\`. Everything stays in this one folder; you never have to change it.`;
let body = skill.replace(/<!-- setup -->[\s\S]*?<!-- \/setup -->/, () => setup).replace('| `engine/` | The program.', '| `src/`, `tools/` | The program.');
for (const left of ['<!--', 'SKILL', '`engine/`', 'my-film']) if (body.includes(left)) throw new Error(`the instructions still say ${left}`);
const intro = `# MEGAPROMPT: a premium film out of one sentence, made by any AI

**For the person:** make a new, empty folder and put this file into it. Open your AI tool in this folder (one that may run commands on your computer) and write the line below. It is made for Macs and Linux (tested on a Mac with an Apple chip, with DeepSeek V4.1 Flash in OpenCode); on Windows, run \`wsl --install\` in PowerShell once and do everything in the Ubuntu window. Node.js has to be installed (nodejs.org, the LTS version); everything else is fetched by itself. Once it is unpacked, \`node tools/install.mjs\` also gives you the skill \`/film\` in OpenCode, Claude Code, Codex, Cursor, Cline, Antigravity and every other tool that knows skills. From then on one line is enough, in any folder: \`/film the history of the bicycle\`.

> Read the first ${TOP} lines of MEGAPROMPT.md and do what they say, step by step. My wish: (for example: a film about the history of the bicycle; or: a launch film for my app, it is in the folder ...).

**For the AI:** only the first ${TOP} lines of this file are for you. After them comes the program as plain text. Do not read it: the first command below unpacks it.

(If you cannot run commands: find the guides \`references/story.md\`, \`references/film-json.md\` and \`references/footage.md\` further down, write the three files in the conversation, tell the person which commands to run, and let them paste back what is printed.)

---

`;
const unpack = `// UNPACK:BEGIN
// Takes the files out of the megaprompt and checks each one. Run it again at any time to put changed files of the kit back;
// your own files (film.json, terminal.json, shots.json, pictures) are never touched.
import { createHash } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
const [from = 'MEGAPROMPT.md', to = '.'] = process.argv.slice(2), end = (s, code) => { console.log(s); process.exit(code); };
if (!existsSync(from)) end(\`STOP  there is no file \${from} in this folder\\n      FIX: run this in the folder in which MEGAPROMPT.md is\`, 1);
const all = readFileSync(from, 'utf8').replace(/\\r\\n/g, '\\n').split('\\n'), files = [], bad = []; let now = null, count = 0;
for (const l of all) {
  const m = l.match(/^=====FILE ([\\w./-]+) ([0-9a-f]{16})=====$/), z = l.match(/^=====END OF (\\d+) FILES=====$/);
  if (m) files.push((now = { name: m[1], want: m[2], lines: [] })); else if (z) { count = +z[1]; now = null; } else if (now) now.lines.push(l);
}
for (const f of files) { f.text = f.lines.join('\\n') + '\\n'; if (createHash('sha256').update(f.text).digest('hex').slice(0, 16) !== f.want || f.name.startsWith('/') || f.name.includes('..')) bad.push(f.name); }
if (!count || files.length !== count || bad.length) end(\`STOP  this copy of the megaprompt is damaged: \${files.length} of \${count || 'unknown'} files found\${bad.length ? \`, changed: \${bad.join(', ')}\` : ''}. Nothing was written.\\n      FIX: get the original file again. Copy it as a file; do not copy and paste its text.\`, 1);
const taken = existsSync(join(to, 'tools/manifest.json')) ? [] : files.filter((f) => existsSync(join(to, f.name))); // another project lives here
if (taken.length) end(\`STOP  this folder already holds other files of the same name: \${taken.slice(0, 5).map((f) => f.name).join(', ')}. Nothing was written.\\n      FIX: make a new, empty folder, put MEGAPROMPT.md into it, and start again there\`, 1);
for (const f of files) { const p = join(resolve(to), f.name); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, f.text); if (f.text.startsWith('#!')) chmodSync(p, 0o755); }
end(\`OK    \${files.length} files unpacked\${to === '.' ? '' : \` into \${to}\`}. Next: npm install\`, 0);
// UNPACK:END`;
const mark = `# END OF THE INSTRUCTIONS\n\nStop reading here. What follows is for the first command above.\n`, first = `${intro}${body}\n\n${mark}`, used = first.split('\n').length - 1; if (used > TOP) throw new Error(`the instructions have ${used} lines, more than ${TOP}`);
const text = `${first}${'\n'.repeat(TOP - used + 1)}\`\`\`js\n${unpack}\n\`\`\`\n\n${files.map(([name, f]) => `=====FILE ${name} ${print(f)}=====\n${readFileSync(f, 'utf8')}`).join('')}=====END OF ${files.length} FILES=====\n`;
writeFileSync('MEGAPROMPT.md', text);

// proof: do what the instructions say, in an empty folder, and compare
const d = mkdtempSync(join(tmpdir(), 'megaprompt-')); writeFileSync(join(d, 'MEGAPROMPT.md'), text); const cmd = text.match(/^sed -n .*$/m)[0], said = execSync(cmd, { cwd: d }).toString().trim();
const wrong = files.filter(([name, f]) => !existsSync(join(d, name)) || !readFileSync(join(d, name)).equals(readFileSync(f))); if (wrong.length) throw new Error(`not the same after unpacking: ${wrong.map((x) => x[0]).join(', ')}`); rmSync(d, { recursive: true });
console.log(`${said}\nMEGAPROMPT.md: ${(text.length / 1000).toFixed(0)} KB, the first ${TOP} lines are the instructions (${used} used), ${files.length} files, unpacks to exactly the same files`);
