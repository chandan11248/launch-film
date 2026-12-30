// The fingerprint of everything that can be seen in the film. Same fingerprint, same picture.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
export const filesIn = (d) => (existsSync(d) ? readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? filesIn(join(d, e.name)) : [join(d, e.name)])) : []).sort();
/** The plan without everything that can only be heard: a louder line or other settings of the mix need no new pictures. */
const drawn = () => { const { voice, music, estimated, ...plan } = JSON.parse(readFileSync('data/plan.json', 'utf8')); return JSON.stringify(plan); };
export const pictureKey = () => { const h = createHash('sha256'); for (const f of [...filesIn('src'), 'data/plan.json', ...filesIn('public').filter((x) => !/^public.(audio|sfx|music)/.test(x))]) h.update(f).update(f === 'data/plan.json' ? drawn() : readFileSync(f)); return h.digest('hex').slice(0, 12); };
export const soundKey = () => { const h = createHash('sha256'); for (const f of ['tools/sound.py', 'data/cues.json', 'data/voice.json', 'voice/take.wav']) if (existsSync(f)) h.update(f).update(readFileSync(f)); return h.digest('hex').slice(0, 12); };
export const json = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
/** Which description a recording or picture was made from: when the description changes, it has to be made again. */
const MADE = 'data/made.json', of = (d) => createHash('sha256').update(JSON.stringify(d)).digest('hex').slice(0, 12), about = (S, n) => (n === 'pictures' ? S.pictures : S.screens ? [{ ...S, screens: 0, pictures: 0 }, S.screens[n]] : S[n]);
export const remember = (file, S, n) => { mkdirSync('data', { recursive: true }); writeFileSync(MADE, JSON.stringify({ ...json(MADE), [`${file} ${n}`]: of(about(S, n)) })); };
export const outdated = (file, S, n) => { const was = json(MADE)?.[`${file} ${n}`]; return !!was && was !== of(about(S, n) ?? null); };
