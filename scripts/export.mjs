// node scripts/export.mjs FOLDER: puts exactly the files that belong into the public repository into a folder, and stops when
// one of them holds something private. The folder may be a clone of the repository: what is no longer in the kit is taken out.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { homedir, userInfo } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = join(dirname(fileURLToPath(import.meta.url)), '..'), to = process.argv[2]; if (!to) { console.log('STOP  the folder is missing\n      FIX: node scripts/export.mjs ../launch-film-public'); process.exit(1); }
const NOT = /(^|\/)(node_modules|data|out|voice|results|__pycache__|\.DS_Store|\.git)(\/|$)|\.(mp4|mp3|wav|m4a|log)$/, OWN = ['README.md', 'LICENSE', 'CONTRIBUTING.md', 'SKILL.md', 'MEGAPROMPT.md', '.gitignore', '.gitattributes', '.github', 'docs', 'engine', 'references', 'scripts', 'evals'];
const KEEP = /^engine\/tools\/voice(\/|$)/, walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => { const f = join(d, e.name), r = relative(HOME, f).replaceAll('\\', '/'); if (NOT.test(r) && !KEEP.test(r)) return []; return e.isDirectory() ? walk(f) : [r]; });
const files = OWN.filter((f) => existsSync(join(HOME, f))).flatMap((f) => (statSync(join(HOME, f)).isDirectory() ? walk(join(HOME, f)) : [f]));
// nothing private: no e-mail addresses, no names of home folders, no keys
const git = (k) => { try { return execFileSync('git', ['config', '--get', k], { cwd: HOME, encoding: 'utf8' }).trim(); } catch { return ''; } }, mine = [homedir(), git('user.email'), git('user.name'), userInfo().username.length > 5 ? userInfo().username : ''].filter(Boolean), wrong = [];
const PRIVATE = [[/[\w.+-]+@(?!example\.|users\.noreply\.)[\w-]+\.(com|org|net|io|ai|dev|edu|co)\b/g, 'an e-mail address'], [/\/(Users|home)\/(?!you\b|name\b|USER\b|runner\b|test\b|\*|\$)[a-z][\w-]+/g, 'a home folder'], [/\b(sk-[\w-]{20,}|gh[pousr]_\w{30,}|AKIA\w{16}|xox[bp]-[\w-]{20,}|AIza[\w-]{30,}|hf_\w{30,})/g, 'a key'], [/-----BEGIN [A-Z ]*PRIVATE KEY-----/g, 'a private key']];
for (const f of files) { const b = readFileSync(join(HOME, f)); if (b.includes(0)) continue; const s = b.toString('utf8'); for (const [r, what] of PRIVATE) for (const m of s.matchAll(r)) wrong.push(`${f}: ${what}: ${m[0]}`); for (const x of mine) if (s.includes(x)) wrong.push(`${f}: holds "${x}"`); }
const known = ['team@mixkit.co'], left = [...new Set(wrong)].filter((w) => !known.some((k) => w.endsWith(k))); if (left.length) { console.log(`STOP  this must not become public:\n${left.map((w) => `      ${w}`).join('\n')}`); process.exit(1); }
mkdirSync(to, { recursive: true }); for (const e of readdirSync(to)) if (e !== '.git') rmSync(join(to, e), { recursive: true }); for (const f of files) { mkdirSync(dirname(join(to, f)), { recursive: true }); cpSync(join(HOME, f), join(to, f)); }
console.log(`OK    ${files.length} files, ${(files.reduce((n, f) => n + statSync(join(HOME, f)).size, 0) / 1e6).toFixed(1)} MB, nothing private found: ${to}`);
