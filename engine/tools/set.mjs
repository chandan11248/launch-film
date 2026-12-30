// npm run set -- terminal.2.show "New words": changes one place in film.json and nothing else. Lines are counted from 1.
// Without a value it takes the field out, or the whole line (npm run set -- terminal.2). The other two files work in the same
// way when they are named first: npm run set -- terminal.json check.1.until "3 dead links".
import { writeFileSync } from 'node:fs';
import { readJson } from './lib/json.mjs';
import { get, pretty, put } from './lib/place.mjs';
import { need, say } from './lib/say.mjs';

const args = process.argv.slice(2), file = ['film.json', 'terminal.json', 'shots.json'].includes(args[0]) ? args.shift() : 'film.json', [path, ...rest] = args, text = rest.join(' ');
const HOW = { 'film.json': 'npm run set -- terminal.2.show "New words". That is "show" in the second line of the terminal scene', 'terminal.json': 'npm run set -- terminal.json check.1.until "3 dead links". That is "until" in the first step of the recording "check"', 'shots.json': 'npm run set -- shots.json screens.list.wait "dead links". That is "wait" of the screen "list"' }[file];
need(file, 'npm run next'); if (!path) say.stop('It has to know what to change', `write it like this: ${HOW}`); const { value: all, wrong } = readJson(file); if (wrong) say.stop(wrong, `correct this line in ${file} by hand`);
const key = path.split('.').at(-1), top = path.split('.')[0]; if (file === 'film.json' && rest.length && ['mix', 'voice', 'look'].includes(top) && !all[top]) all[top] = {}; // groups that may be missing
let value = rest.length ? text : undefined; const LISTS = /^(\d+|show|items|answer|look|title|page|lines|facts|sync|colors|seeds|hook|terminal|room|end|mix|voice|setup|env|allow|hide|steps|before|screens|pictures|fill|click)$/, NUMBERS = /^(value|copies|size|gain|wait|hold|step|timeout|quiet|width|scroll|top)$/;
if (/^\s*[[{]/.test(text) && (LISTS.test(key) || !path.includes('.'))) { try { value = JSON.parse(text); } catch (e) { say.stop(`The value is not valid JSON: ${e.message}`, 'put it in single quotes, with double quotes inside: npm run set -- hook.page.title \'["Two short", "lines"]\''); } }
else if (/^(clear|enter|dark|phone|best)$/.test(key) && /^(true|false)$/.test(text)) value = text === 'true'; else if ((NUMBERS.test(key) || top === 'mix') && text.trim() && !Number.isNaN(+text)) value = +text;
const was = get(all, path); if (value === undefined && was === undefined) say.stop(`There is nothing at ${path} in ${file}`, `write it like this: ${HOW}`); if (!put(all, path, value)) say.stop(`There is no place ${path} in ${file}`, `write it like this: ${HOW}`);
if (value !== undefined && JSON.stringify(was) === JSON.stringify(value)) say.note(`${path} was ${JSON.stringify(was)} already, so nothing has changed. If a tool has stopped because of it, another value is needed`);
writeFileSync(file, `${pretty(all)}\n`); say.done(value === undefined ? `${path} is taken out of ${file} (it was ${JSON.stringify(was)})` : `${path} in ${file} is now ${JSON.stringify(value)}`); console.log('      Next: npm run next');
