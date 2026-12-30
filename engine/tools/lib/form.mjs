// The form of the files that a person or an AI writes: what may stand where, and how it must look. Whatever is different
// is named in plain words, and the right form is shown with it, so that no tool ever stumbles over a wrong form.
import { page } from './say.mjs';

export const group = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const text = (v) => typeof v === 'string', number = (v) => typeof v === 'number', all = (v, ok, n) => Array.isArray(v) && v.every(ok) && (!n || v.length === n);
const KIND = {
  text: [text, 'a text in quotation marks: "..."'], texts: [(v) => all(v, text), 'a list of texts: ["...", "..."]'], lines: [(v) => text(v) || all(v, text), 'a text, or a list of texts: ["...", "..."]'], pair: [(v) => all(v, text, 2), 'two texts: ["Search", "bread"]'], pairs: [(v) => all(v, (x) => all(x, text, 2)), 'a list of pairs: [["before.png", "after.png"], ...]'],
  number: [number, 'a number, without quotation marks'], numbers: [(v) => all(v, number), 'a list of numbers: [11, 23]'], place: [(v) => all(v, number, 2), 'two numbers from 0 to 1: [0.72, 0.31]'], yes: [(v) => typeof v === 'boolean', 'true or false, without quotation marks'], wait: [(v) => text(v) || number(v), 'a text that appears, or a number of seconds'],
  group: [group, 'a group with fields: { ... }'], groups: [(v) => all(v, group), 'a list of groups: [ { ... }, { ... } ]'],
};
const table = (s) => Object.fromEntries(s.split(' ').map((x) => x.split(':')));
const FORM = {
  film: table('name:text url:text accent:text look:group not_by:text logo:text music:text mix:group voice:group hook:group terminal:group room:group end:group facts:groups'), voice: table('engine:text style:text seeds:numbers file:text'), fact: table('claim:text source:text'), look: table('floor:text type:text'), item: table('name:text text:text date:text image:text back:text value:number best:yes'),
  hook: table('page:group copies:number lines:groups'), page: table('kind:text brand:text title:lines small:text date:text after:text source:text'), terminal: table('recording:text colors:group on:group lines:groups'), scene: table('lines:groups'),
  line: table('do:text say:text show:lines note:text size:number gain:number wait:number hold:number sync:group text:text recording:text step:number screen:text on:text items:groups number:text ask:text answer:lines word:text image:text'),
  recording: table('folder:text prompt:text setup:texts env:group allow:texts steps:groups'), typed: table('type:text paste:text key:text wait:number until:text timeout:number quiet:number clear:yes enter:yes'),
  shots: table('base:text start:text folder:text width:number dark:yes hide:texts allow:texts screens:group pictures:pairs'), screen: table('open:text wait:wait before:groups steps:groups width:number dark:yes hide:texts'), image: table('image:text click:place then:text phone:yes top:number scroll:number'),
  step: table('click:text drag:text scroll:number wait:wait'), before: table('click:text fill:pair press:text open:text scroll:number wait:wait'),
};
/** Names that people like to invent, and what they are called here. */
const MEANT = Object.fromEntries(['type: command cmd run input exec execute', 'open: url path page href address link route', 'url: website address link domain homepage', 'accent: color colour brandcolor primarycolor', 'name: title product productname', 'say: narration voice voiceover speech spoken audio script text', 'show: caption text display words headline onscreen title', 'do: action type kind shot', 'text: highlight match mark word words', 'screen: image picture shot name', 'until: expect waitfor output ready wait_for', 'wait: waitfor until expect delay wait_for', 'folder: cwd dir directory workdir', 'lines: scenes steps shots items', 'steps: actions events interactions commands', 'claim: fact text statement', 'source: url link proof', 'click: selector button tap', 'start: command server run', 'base: url address host', 'wait: pause', 'items: list points entries events stations cards bars', 'ask: question prompt', 'answer: reply response', 'number: figure value amount', 'word: name title', 'back: after behind', 'value: amount number height', 'date: year when time', 'not_by: owner unofficial', 'look: style theme design'].flatMap((x) => { const [to, from] = x.split(': '); return from.split(' ').map((f) => [f, to]); }).reduce((m, [f, to]) => m.set(f, [...(m.get(f) ?? []), to]), new Map()));
const meant = (k, kind, o) => (MEANT[k.toLowerCase().replace(/[^a-z_]/g, '')] ?? []).find((x) => FORM[kind][x] && !(x in o));
const called = (v) => (Array.isArray(v) ? 'a list' : v === null ? 'null' : group(v) ? 'a group' : `a ${text(v) ? 'text' : typeof v === 'boolean' ? 'true or false' : typeof v}`);
/** What is wrong with one group: a list of { where, what, fix, hard }. "hard" is a wrong form; a field nobody reads is only a misunderstanding, but it must not pass in silence. Names that begin with _ are free for comments. */
export const form = (o, where, kind) => (group(o) ? Object.entries(o) : []).flatMap(([k, v]) => {
  const want = KIND[FORM[kind][k]]; if (!want) return k.startsWith('_') ? [] : [{ where: where || 'at the top level', what: `"${k}" does not exist here and does nothing`, fix: `${meant(k, kind, o) ? `it is called "${meant(k, kind, o)}"` : 'leave it out'}. What can stand here: ${Object.keys(FORM[kind]).join(', ')}`, key: k, meant: meant(k, kind, o) }];
  return want[0](v) ? [] : [{ where: where ? `${where}, "${k}"` : `"${k}"`, what: `is ${called(v)}, but it must be ${want[1]}`, fix: 'write it as in the example', hard: true }];
});
const each = (v, f) => (Array.isArray(v) ? v.flatMap((x, i) => (group(x) ? f(x, i + 1) : [])) : []);
const names = (o, what, f) => Object.entries(o).filter(([n]) => !n.startsWith('_')).flatMap(([n, v]) => (group(v) ? f(n, v) : [{ where: `"${n}"`, what: `is ${called(v)}, but it must be ${what}: "NAME": { ... }`, fix: 'write it as in the example', hard: true }]));
const FILES = {
  'terminal.json': (T) => names(T, 'a recording', (n, r) => [...form(r, `"${n}"`, 'recording'), ...(r.steps ? [] : [{ where: `"${n}"`, what: 'has no "steps"', fix: 'add "steps": [ { "type": "your command", "until": "a text from the last thing it prints" } ]', hard: true }]), ...each(r.steps, (s, i) => form(s, `"${n}", step ${i}`, 'typed'))]),
  'shots.json': (S) => [...form(S, '', 'shots'), ...(S.screens || S.pictures ? [] : [{ where: 'the file', what: 'has no "screens"', fix: 'add "screens": { "NAME": { "open": "/", "wait": "a text on the finished page" } }', hard: true }]),
    ...(group(S.screens) ? names(S.screens, 'a screen', (n, d) => [...form(d, `"${n}"`, d.image ? 'image' : 'screen'), ...(d.image ? [] : [...each(d.steps, (a, i) => form(a, `"${n}", step ${i}`, 'step')), ...each(d.before, (a, i) => form(a, `"${n}", before ${i}`, 'before'))])]) : [])],
};
/** Everything that is wrong with the form of terminal.json or shots.json, as one text with the right form, or null. */
export const misformed = (file, value) => {
  const bad = group(value) ? FILES[file](value) : [{ where: 'the file', what: `is ${called(value)}, but it must be a group: { ... }`, fix: 'write it as in the example', hard: true }]; if (!bad.length) return null; const example = file.replace('.json', '.example.json');
  return `${bad.some((b) => b.hard) ? `${file} does not have the right form yet. This is the right form, for another product (${example}):\n\n${page(example)}\n\n` : ''}${bad.length} thing${bad.length > 1 ? 's' : ''} to fix in ${file}:\n\n${bad.map((b, i) => `${i + 1}. ${b.where}: ${b.what}\n    FIX: ${b.fix}`).join('\n')}`;
};
