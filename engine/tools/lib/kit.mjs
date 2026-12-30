// Is the kit still as it was made? tools/manifest.json holds a fingerprint of each of its files.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
export const print = (f) => createHash('sha256').update(readFileSync(f, 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 16);
export const kit = () => { const all = JSON.parse(readFileSync('tools/manifest.json', 'utf8')), names = Object.keys(all), gone = names.filter((f) => !existsSync(f)); return { count: names.length, gone, changed: names.filter((f) => !gone.includes(f) && print(f) !== all[f]) }; };
export const REPAIR = existsSync('MEGAPROMPT.md') && existsSync('unpack.mjs') ? 'node unpack.mjs MEGAPROMPT.md' : 'copy the content of the skill\'s folder "engine", and its folder "references", into this folder again'; // both leave your own files as they are
