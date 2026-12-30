// Puts the sound effects and the music into public/. Seven effects are free for everything (CC0, by Kenney) and are part of
// the kit, in effects.json. Mixkit's licence allows its sounds inside a film but not to be passed on as files, so they are
// fetched on every computer, once, and each file is checked.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { CACHE } from './lib/say.mjs';

const MIXKIT = {
  1125: '04837e10d65b23aede5626d833e4e46001e90e908817200da1dcf21a51d36205', 1530: '2e945267f56208884153867d062838888e6bddc92b512e130aa9566255ad36bb',
  2070: '4a2a7efe6d0cca482220016d1cf2a7a06ec3dcbb08d11fd3ed3691df7c58c9e9', 2182: '3076e618e5402652e2d978ec6285d990f8529fda52f59e451464104fe7f96dd4',
  2384: '12cbaf57684bd8657b66a6174d642af4eb19d410e022ac1fb51604faeee491ed', 2533: '516d9aa5b41e0e260a41170230c815dbc02fe3284f4cac0e5e178c539d6f1756',
  2542: '1658f41d4a3eb696daeaf4c73c50df3f9fa1a262f3b1371604dbd86b9beabe25', 2857: 'c05e7e46c1d5b9d18e9fe64161d1cc567ebfcfc2674959b6e3dd4947904cc2af',
  2997: 'b3fd0b913f549f13b2fae8c200cb947738f04cc39de7df070359e66d06ee9edb',
};
const right = (f, want) => existsSync(f) && (!want || createHash('sha256').update(readFileSync(f)).digest('hex') === want);
const download = async (url) => { for (let i = 1; ; i++) try { const r = await fetch(url, { signal: AbortSignal.timeout(90000) }); if (!r.ok) throw new Error(`the server answered ${r.status}`); return Buffer.from(await r.arrayBuffer()); } catch (e) { if (i === 3) throw e; await new Promise((ok) => setTimeout(ok, 1500 * i)); } };
/** Returns what could not be fetched. */
export const fetchSounds = async (music) => {
  const lost = [], m = JSON.parse(readFileSync('tools/tracks.json', 'utf8'))[music], kept = join(CACHE, 'sounds'); for (const d of ['public/sfx', 'public/music', kept]) mkdirSync(d, { recursive: true });
  for (const [n, b] of Object.entries(JSON.parse(readFileSync('tools/effects.json', 'utf8')))) if (!existsSync(`public/sfx/${n}`)) writeFileSync(`public/sfx/${n}`, Buffer.from(b, 'base64'));
  const take = async (what, file, url, want) => { const keep = join(kept, basename(file)); if (right(file, want)) return; try { if (!right(keep, want)) { writeFileSync(keep, await download(url)); if (!right(keep, want)) throw new Error('the file at this address has changed'); } copyFileSync(keep, file); } catch (e) { lost.push({ what, file, url, why: e.message }); } };
  await Promise.all([...Object.entries(MIXKIT).map(([id, want]) => take('effect', `public/sfx/mixkit-${id}.wav`, `https://assets.mixkit.co/active_storage/sfx/${id}/${id}.wav`, want)), ...(m?.url ? [take('music', `public/music/${music}.mp3`, m.url, m.sha256)] : [])]);
  return lost;
};
