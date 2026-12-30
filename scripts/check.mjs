// node scripts/check.mjs: plans three invented films that use all 18 scenes in three looks, and checks the types. It takes
// about half a minute. node scripts/check.mjs look: draws their moments as well, onto sheets to look at.
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = join(dirname(fileURLToPath(import.meta.url)), '..'), ENGINE = join(HOME, 'engine'), look = process.argv[2] === 'look', at = mkdtempSync(join(tmpdir(), 'film-check-'));
if (!existsSync(join(ENGINE, 'node_modules'))) { console.log('STOP  the packages are missing\n      FIX: cd engine && npm install'); process.exit(1); }
const source = 'https://example.com/lighthouse', facts = [{ claim: 'The lighthouse was built in 1811 and is 35 metres high', source }, { claim: 'Its light can be seen for 28 kilometres; in 1812 it was 9 kilometres', source }], end = { lines: [{ do: 'name', say: 'The lighthouse.' }, { do: 'tagline', say: 'One lamp, and a whole coast could sleep.', show: 'A whole coast could *sleep.*' }] };
const films = {
  'paper-modern': { look: { floor: 'paper', type: 'modern' }, logo: 'mark.svg', accent: '#c8452d', lines: [
    { do: 'gate', say: 'All night the rock was dark, then a door opened.', show: 'A door *opened.*', on: 'opened' }, { do: 'symbol', image: 'mark.svg', say: 'This is the sign of the lighthouse.', show: 'This is the *sign.*' }, { do: 'page', image: 'photos/page.jpg', say: 'Everybody can read it there.', text: 'a light on the rock' },
    { do: 'cards', say: 'It needs a rock, a lamp, and patience.', show: 'It needs *three* things.', items: [{ name: 'Rock', text: 'Under water twice a day' }, { name: 'Lamp', text: 'It never goes out' }, { name: 'Patience', text: 'Four winters' }] },
    { do: 'photos', say: 'This is how it looks from the sea.', show: 'Seen from the *sea.*', items: [{ image: 'photos/wide.jpg', name: 'From the sea' }, { image: 'photos/high.jpg', name: 'From the rock' }] }, { do: 'grow', say: 'One light, then lights on every coast.', show: 'On *every* coast.' }] },
  'night-loud': { look: { floor: 'night', type: 'loud' }, accent: '#e0a526', lines: [
    { do: 'maze', say: 'Every way home was long, and then it was simple.', show: 'Then it was *simple.*', on: 'simple' }, { do: 'number', say: 'It stands thirty-five metres above the waves.', number: '35', show: 'metres above the *waves*' }, { do: 'timeline', say: 'First the rock. Then the light.', items: [{ date: '1811', name: 'The tower', text: 'Stone upon stone', image: 'photos/high.jpg' }, { date: '1812', name: 'The light', text: 'Its first whole year' }] },
    { do: 'stairs', say: 'Rock, stone, stair, lamp.', show: 'Step by *step.*', items: [{ name: 'Rock' }, { name: 'Stone' }, { name: 'Stair' }, { name: 'Lamp' }] }, { do: 'bars', say: 'It shone nine kilometres, and now twenty-eight.', show: 'Three times as *far.*', items: [{ name: '1812', value: 9, text: '9 km' }, { name: 'Today', value: 28, text: '28 km', best: true }] }, { do: 'crowd', say: 'All ships turned away, and one came home.', show: 'One came *home.*', on: 'home' }] },
  'tint-classic': { look: { floor: 'tint', type: 'classic' }, accent: '#2f6f9f', lines: [
    { do: 'time', say: 'Night after night nobody slept.', show: 'Nobody *slept.*' }, { do: 'order', say: 'The storm threw everything about, until the light came.', show: 'Until the *light* came.', on: 'light' }, { do: 'chat', say: 'So who keeps it burning?', show: 'Who *keeps* it?', ask: 'Who is up there?', answer: ['Two men and a lamp.', 'They take turns.'] },
    { do: 'bridge', say: 'It brings the sea to the harbour.', show: 'The way *home.*', on: 'harbour', items: [{ name: 'The sea' }, { name: 'The harbour' }] }, { do: 'wave', say: 'Sailors only call it the lamp.', word: 'Lamp' }, { do: 'words', say: 'Somebody is awake for you.', show: ['Somebody is', '*awake.*'] }] },
};
const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a]), node = (cwd, ...a) => spawnSync(process.execPath, a, { cwd, encoding: 'utf8', env: { ...process.env, LAUNCH_WAIT: '900' } }); let bad = 0; const seen = new Set();
const say = (ok, what, more = '') => { if (!ok) bad++; console.log(`${ok ? 'OK   ' : 'WRONG'} ${what}${ok ? '' : `\n${more}`}`); };
for (const [name, f] of Object.entries(films)) {
  const d = join(at, name); cpSync(ENGINE, d, { recursive: true, filter: (x) => !/[\\/](node_modules|data|out|voice|public)$/.test(x) }); cpSync(join(HOME, 'references'), join(d, 'references'), { recursive: true }); symlinkSync(join(ENGINE, 'node_modules'), join(d, 'node_modules'), 'dir'); mkdirSync(join(d, 'photos')); mkdirSync(join(d, 'data'));
  writeFileSync(join(d, 'mark.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 4 96 50 50 96 4 50Z" fill="#c8452d"/><circle cx="50" cy="50" r="17" fill="#fdfcfa"/></svg>'); ff('-f', 'lavfi', '-i', 'testsrc2=s=1600x1000', '-frames:v', '1', join(d, 'photos/wide.jpg')); ff('-f', 'lavfi', '-i', 'testsrc2=s=1000x1400', '-frames:v', '1', join(d, 'photos/high.jpg')); ff('-f', 'lavfi', '-i', 'color=white:s=3200x2000', '-frames:v', '1', join(d, 'photos/page.jpg'));
  writeFileSync(join(d, 'photos/page.json'), JSON.stringify({ url: source, head: 'There is a light on the rock', words: 'There is a light on the rock'.split(' ').map((w, i) => ({ w, x: 0.12 + (i % 4) * 0.1, y: i < 4 ? 0.3 : 0.38, b: 0.08, h: 0.06, s: 48 })) }));
  const { lines, ...rest } = f; lines.forEach((l) => seen.add(l.do)); writeFileSync(join(d, 'film.json'), JSON.stringify({ name: 'Lighthouse', url: 'example.com', ...rest, room: { lines }, end, facts }, null, 1));
  const p = node(d, 'tools/plan.mjs'); say(p.status === 0, `${name}: ${/[\d.]+ seconds/.exec(p.stdout)?.[0] ?? 'no plan'}, ${lines.map((l) => l.do).join(', ')}`, p.stdout + p.stderr);
  if (look && p.status === 0) { const r = node(d, 'tools/render.mjs', 'look'); say(r.status === 0, `${name}: look at ${join(d, 'out/look')}`, r.stdout + r.stderr); }
}
const all = [...readFileSync(join(HOME, 'references/scenes.md'), 'utf8').matchAll(/^\| `(\w+)` \|/gm)].map((m) => m[1]).filter((k) => !['say', 'show', 'name', 'text', 'number', 'word', 'ask', 'value'].includes(k) || k === 'number'), open = [...new Set(all)].filter((k) => !seen.has(k)); say(!open.length, `all ${seen.size} scenes of references/scenes.md are used`, `not used: ${open.join(', ')}`);
const t = spawnSync(process.execPath, [join(ENGINE, 'node_modules/typescript/bin/tsc'), '--noEmit'], { cwd: join(at, 'paper-modern'), encoding: 'utf8' }); say(t.status === 0, 'the types are right', t.stdout);
if (!look) rmSync(at, { recursive: true, force: true }); console.log(bad ? `\n${bad} wrong` : '\nOK    everything is right'); process.exit(bad ? 1 : 0);
