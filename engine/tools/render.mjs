// npm run look       pictures of every moment that matters, on sheets to look at; each is checked: can its words be read?
// npm run preview    the whole film with sound, small and rough, made to be watched
// npm run film       the film at full quality. It is drawn in parts and goes on where it stopped; then it is checked
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { bundle } from '@remotion/bundler';
import { openBrowser, renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { headless } from './lib/browser.mjs';
import { job } from './lib/job.mjs';
import { pictureKey, soundKey } from './lib/key.mjs';
import { free as memory, gentle } from './lib/machine.mjs';
import { command } from './lib/place.mjs';
import { need, page, say } from './lib/say.mjs';

const args = process.argv.slice(2), work = args[0] === '--work', mode = work ? args[1] : args[0], ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { maxBuffer: 1e9 }), json = (f) => JSON.parse(readFileSync(f, 'utf8'));
if (!['look', 'preview', 'film'].includes(mode)) say.stop(`render.mjs does not know "${mode ?? ''}"`, 'use: npm run look, npm run preview or npm run film');
if (!work) {
  need('film.json', 'npm run next'); const r = spawnSync(process.execPath, ['tools/plan.mjs'], { encoding: 'utf8' }); if (r.status !== 0) { process.stdout.write(r.stdout + r.stderr); process.exit(r.status ?? 1); } const { estimated } = json('data/plan.json');
  if (mode === 'film' && estimated) say.stop('The voice of this film is not recorded yet, or a line has been changed since', 'run first: npm run voice');
  if (mode !== 'look' && estimated) say.note('this preview has no voice yet; make it with: npm run voice');
  await job(mode, 'tools/render.mjs', ['--work', mode]); process.exit(0);
}

if (mode !== 'look') { const r = spawnSync(process.execPath, ['tools/sound.mjs', '--work'], { stdio: 'inherit' }); if (r.status !== 0) process.exit(r.status ?? 1); }
const plan = json('data/plan.json'), M = await gentle(), { gl } = M, chromiumOptions = { gl, ...(gl === 'swangle' ? { flags: { 'enable-unsafe-swiftshader': true } } : {}) }, common = { chromiumOptions, logLevel: 'error', timeoutInMilliseconds: M.soft ? 600000 : 120000 };
const key = pictureKey(), site = `out/.work/${key}`;
mkdirSync(site, { recursive: true }); for (const d of readdirSync('out/.work')) if (d !== key) rmSync(join('out/.work', d), { recursive: true, force: true }); // the parts of an older version of the film are of no use
const serveUrl = existsSync(`${site}/site/index.html`) ? join(process.cwd(), site, 'site') : await bundle({ entryPoint: join(process.cwd(), 'src/index.tsx'), outDir: join(process.cwd(), site, 'site'), symlinkPublicDir: process.platform !== 'win32', enableCaching: false /* it would leave 290 MB behind with every film */ });
const clock = (s) => (s > 5400 ? `${(s / 3600).toFixed(1)} hours` : s > 100 ? `${Math.round(s / 60)} minutes` : `${Math.max(1, Math.round(s))} seconds`);

/** Single pictures, several at once. list: [{ f, to }] */
const stills = async (list, inputProps, more = {}) => {
  const todo = [...list], open = () => openBrowser('chrome', { chromiumOptions, logLevel: 'error' }), one = async () => { let b = await open(), composition = await selectComposition({ serveUrl, id: 'film', inputProps, puppeteerInstance: b, ...common }); for (let x; (x = todo.shift()); ) for (let k = 0; ; k++) try { await renderStill({ composition, serveUrl, frame: x.f, output: x.to, inputProps, puppeteerInstance: b, overwrite: true, imageFormat: 'png', ...common, ...more }); break; } catch (e) { if (k > 1) throw e; await b.close({ silent: true }).catch(() => {}); b = await open(); composition = await selectComposition({ serveUrl, id: 'film', inputProps, puppeteerInstance: b, ...common }); } await b.close({ silent: true }); };
  await Promise.all(Array.from({ length: Math.min(M.tabs, 4, list.length) }, one));
};

/** The whole film as one silent file, drawn in parts by several browsers at once. */
const picture = async (dir, inputProps, { size, nth = 1, scale = 1, crf, format }) => {
  mkdirSync(dir, { recursive: true }); const n = plan.frames, list = []; for (let a = 0; a < n; a += size) list.push([a, Math.min(n, a + size) - 1]); const file = (i) => `${dir}/part-${String(i).padStart(3, '0')}.mp4`, len = ([a, z]) => Math.ceil((z - a + 1) / nth), total = list.reduce((s, x) => s + len(x), 0), todo = list.map((_, i) => i).filter((i) => !existsSync(file(i)));
  let done = list.reduce((s, x, i) => s + (todo.includes(i) ? 0 : len(x)), 0); const before = done, t0 = Date.now(), live = new Map(); if (done) console.log(`  ${done} of ${total} frames are already there`); let told = Date.now() - 12000;
  const tell = () => { const now = done + [...live.values()].reduce((a, b) => a + b, 0), v = (now - before) / ((Date.now() - t0) / 1000); if (v > 0) console.log(`  picture: ${now} of ${total} frames, ${v.toFixed(v < 3 ? 2 : 0)} a second, about ${clock((total - now) / v)} left`); told = Date.now(); };
  const workers = Math.max(1, Math.min(todo.length, Math.ceil(M.tabs / 2))), concurrency = Math.max(1, Math.floor(M.tabs / workers)), full = Math.max(workers, Math.min(todo.length, Math.ceil(M.most / 2)));
  let busy = workers; const tight = () => { if (busy < 2 || !todo.length || memory() > 2.5) return false; busy--; say.note('other programs need the memory now, so fewer pictures are drawn at a time until there is room again'); return true; }; // one browser less gives about 3 GB back
  const run = async (start) => {
    let b = null; for (let i; !tight() && (i = todo.shift()) !== undefined; ) for (let k = 0; ; k++) try {
      b ??= await openBrowser('chrome', { chromiumOptions, logLevel: 'error' }); const composition = await selectComposition({ serveUrl, id: 'film', inputProps, puppeteerInstance: b, ...common }), tmp = file(i).replace('.mp4', '.tmp.mp4');
      await renderMedia({ composition, serveUrl, codec: 'h264', outputLocation: tmp, inputProps, frameRange: list[i], everyNthFrame: nth, scale, muted: true, imageFormat: format, ...(format === 'jpeg' ? { jpegQuality: 90 } : {}), crf, x264Preset: 'fast', pixelFormat: 'yuv420p', colorSpace: 'bt709', concurrency: k ? 1 : concurrency, puppeteerInstance: b, overwrite: true, ...common, onProgress: ({ encodedFrames }) => { live.set(i, encodedFrames); if (Date.now() - told > 20000) tell(); } });
      renameSync(tmp, file(i)); live.delete(i); done += len(list[i]); if (busy < full && todo.length > 1 && memory() > 7) { busy++; start(); } break; // there is room again: one browser more
    } catch (e) { live.delete(i); await b?.close({ silent: true }).catch(() => {}); b = null; if (k > 2) throw new Error(`frames ${list[i].join(' to ')} could not be drawn: ${e.message}`); }
    await b?.close({ silent: true }).catch(() => {});
  };
  await new Promise((ok, no) => { let on = 0; const start = () => { on++; run(start).then(() => { if (!--on) ok(); }, no); }; for (let i = 0; i < workers; i++) start(); });
  tell(); writeFileSync(`${dir}/list.txt`, list.map((_, i) => `file '${file(i).split('/').pop()}'`).join('\n')); ff('-f', 'concat', '-safe', '0', '-i', `${dir}/list.txt`, '-c', 'copy', `${dir}/picture.mp4`);
  const got = +execFileSync('ffprobe', ['-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', `${dir}/picture.mp4`]).toString().replace(/\D/g, ''); if (got !== total) { rmSync(dir, { recursive: true, force: true }); say.stop(`The parts hold ${got} frames instead of ${total}`, 'run the same command again; it starts afresh'); } return `${dir}/picture.mp4`;
};

if (mode === 'look') {
  const L = json('data/look.json').map((m) => ({ ...m, f: Math.min(plan.frames - 1, Math.round(m.t * plan.fps)) })), id = (m) => `${String(m.f).padStart(4, '0')}-${m.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40).replace(/-$/, '')}`; rmSync('out/look', { recursive: true, force: true }); mkdirSync('out/look', { recursive: true }); mkdirSync(`${site}/bare`, { recursive: true });
  const t0 = Date.now(); await stills(L.map((m) => ({ f: m.f, to: `out/look/${id(m)}.png` })), { passes: M.soft ? 8 : 32, sound: false, words: true }); const told = L.filter((m) => m.words); await stills(told.map((m) => ({ f: m.f, to: `${site}/bare/${m.f}.png` })), { passes: M.soft ? 4 : 12, sound: false, words: false });
  const lum = (r, g, b) => { const f = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }, bad = [], film = json('film.json'), plain = (x) => [x ?? ''].flat().join(' ').replace(/\*/g, '').trim();
  const line = (text) => { for (const act of ['hook', 'terminal', 'room', 'end']) { const k = (film[act]?.lines ?? []).findIndex((l) => plain(l.note) === text); if (k >= 0) return { fix: `the small line "note" of ${act} line ${k + 1} cannot be read on this picture. Take it out there, or put it into another line`, run: `npm run set -- ${act}.${k + 1}.note` }; const i = (film[act]?.lines ?? []).findIndex((l) => plain(l.show ?? l.say) === text), w = film[act]?.lines[i]?.wait ?? 0; if (i >= 0 && act === 'room' && !['screen', 'pictures'].includes(film.room.lines[i].do)) return { fix: `make "show" of room line ${i + 1} shorter: 2 to 4 words` }; if (i >= 0) return { fix: `change "show" of ${act} line ${i + 1} (shorter, or broken into a list of lines), choose another "text" to mark there, or let it come later with "wait"`, run: w < 1.5 ? command(`${act}.${i + 1}.wait`, w + 0.5) : undefined }; } return { fix: 'make these words shorter in film.json' }; };
  for (const m of told) { // what stands behind the words?
    const px = ff('-i', `${site}/bare/${m.f}.png`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-');
    for (const w of m.words) { const [x0, y0, x1, y1] = w.box.map((v, i) => Math.max(0, Math.min(i % 2 ? 1079 : 1919, v))), own = lum(...[1, 3, 5].map((i) => parseInt(w.color.slice(i, i + 2), 16))), c = []; let edge = 0, n = 0; const y8 = (o) => 0.2126 * px[o] + 0.7152 * px[o + 1] + 0.0722 * px[o + 2];
      for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1 - 3; x += 2) { const o = (y * 1920 + x) * 3, l = lum(px[o], px[o + 1], px[o + 2]); c.push((Math.max(l, own) + 0.05) / (Math.min(l, own) + 0.05)); if (Math.abs(y8(o) - y8(o + 9)) > 38) edge++; n++; }
      c.sort((a, b) => a - b); const low = c[Math.floor(c.length * 0.02)], busy = (100 * edge) / n; if (process.env.LOOK_NUMBERS) console.log(`  ${m.t.toFixed(2)} contrast ${low.toFixed(1)}, edges ${busy.toFixed(2)} %  ${w.text}`); const see = `see out/look/${id(m)}.png`; if (low < 3) bad.push({ what: `second ${m.t.toFixed(1)}: "${w.text}" is hard to read (contrast ${low.toFixed(1)}, at least 3 is needed), ${see}`, ...line(w.text) }); else if (busy > 0.8) bad.push({ what: `second ${m.t.toFixed(1)}: something stands behind "${w.text}", ${see}`, ...line(w.text) }); }
  }
  for (const m of L) { // an empty picture? and at the cuts between scenes: is the block in the middle, so that no cut can be seen?
    const cut = /^into the (block|room)$/.test(m.name), g = ff('-i', `out/look/${id(m)}.png`, '-vf', `${cut ? 'crop=iw/3:ih/3,' : ''}scale=192:108`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'), n = g.length / 3, a = [0, 0, 0], v = [0, 0, 0]; g.forEach((x, i) => { a[i % 3] += x / n; }); g.forEach((x, i) => { v[i % 3] += (x - a[i % 3]) ** 2 / n; });
    const plain = Math.max(...v) < 1, brand = plain && a.every((x, i) => Math.abs(x - parseInt(plan.look.accent.slice(1 + i * 2, 3 + i * 2), 16)) < 6);
    if (cut && !brand) bad.push({ what: `second ${m.t.toFixed(1)}: the cut to the next scene would be seen, see out/look/${id(m)}.png`, fix: 'run npm run look again. If it stays, a file in src/ was changed: npm run next names it and says how to get it back' }); else if (plain && !cut && !/the plan of the room|the mark/.test(m.name)) bad.push({ what: `second ${m.t.toFixed(1)} (${m.name}): the picture is empty, see out/look/${id(m)}.png`, fix: 'if it is a screen of the app, take its picture again, with "wait": "a text from the finished page" in shots.json. Otherwise run npm run look again' });
  }
  const b = await headless(), p = await b.newPage({ viewport: { width: 1956, height: 1000 } }), sheets = []; // the sheets, with captions
  for (let s = 0; s * 12 < L.length; s++) { const part = L.slice(s * 12, s * 12 + 12); await p.setContent(`<body style="margin:0;background:#222;color:#fff;font:600 21px system-ui,sans-serif"><div id="g" style="display:grid;grid-template-columns:repeat(3,640px);gap:12px;padding:6px">${part.map((m) => `<div><img width="640" height="360" src="data:image/jpeg;base64,${ff('-i', `out/look/${id(m)}.png`, '-vf', 'scale=960:-1', '-q:v', '3', '-f', 'mjpeg', '-').toString('base64')}"><div style="padding:3px 4px;white-space:nowrap;overflow:hidden;width:630px">${m.t.toFixed(1)} s &nbsp;${m.name.replace(/</g, '&lt;')}</div></div>`).join('')}</div></body>`); const to = `out/look/sheet-${s + 1}.jpg`; await p.locator('#g').screenshot({ path: to, type: 'jpeg', quality: 86 }); sheets.push(to); }
  await b.close(); console.log(`${L.length} pictures in ${clock((Date.now() - t0) / 1000)}. ${bad.length ? '' : `The words can be read in all ${told.length} places that have words.`}`); if (bad.length) { console.log(`\n${bad.length} thing${bad.length > 1 ? 's' : ''} to fix:\n${bad.map((x, i) => `${i + 1}. ${x.what}\n    FIX: ${x.fix}${x.run ? `\n    or run: ${x.run}` : ''}`).join('\n')}\n`); process.exit(1); }
  writeFileSync('data/looked.json', JSON.stringify({ key, sheets })); say.done(`now LOOK at ${sheets.join(', ')} (or let a person look):\n\n${page('references/steps.md', '- [ ] All words', 'Something is wrong?').split('\n').filter((l) => (film.terminal || !/In the terminal/.test(l)) && (film.room?.lines?.some((x) => x.do === 'screen') || !/The app's screens|After a click/.test(l))).join('\n')}\n\n      Something is wrong? Correct the line in film.json, or take the picture again. Then: npm run next`); process.exit(0);
}
if (mode === 'preview') {
  const v = await picture(`${site}/preview`, { passes: M.soft ? 4 : 10, sound: false, words: true }, { size: 480, nth: 2, scale: 0.5, crf: 16, format: 'jpeg' }); ff('-i', v, '-i', 'public/audio/mix.wav', '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', 'out/preview.mp4'); writeFileSync('data/previewed.json', JSON.stringify({ key, sound: soundKey() })); say.done('out/preview.mp4 is ready: small and a little rough, but with the real timing and sound. A person should watch it now, before the full film is drawn'); process.exit(0);
}
const passes = +(process.env.PASSES ?? (M.soft ? 16 : 64)), name = plan.name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'film', to = `out/${name}.mp4`; if (M.soft) say.note('this computer has no graphics chip the browser can use, so drawing takes long and is done with fewer passes; a Mac with an Apple chip or a computer with a graphics card gives the full quality');
const free = Number(execFileSync('df', ['-k', '.']).toString().trim().split('\n').pop().trim().split(/\s+/)[3]) / 1e6; if (free < 3) say.stop(`Only ${free.toFixed(1)} GB of the disk is free, 3 are needed`, 'free some space, then run npm run film again');
const v = await picture(`${site}/film-${passes}`, { passes, sound: false, words: true }, { size: 240, crf: 5, format: 'png' }); console.log('  putting picture and sound together');
ff('-i', v, '-i', 'public/audio/mix.wav', '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'libx264', '-preset', 'slow', '-crf', '15', '-profile:v', 'high', '-level', '4.2', '-refs', '4', '-maxrate', '50M', '-bufsize', '62M', '-pix_fmt', 'yuv420p', '-g', '120', '-x264-params', 'aq-mode=3', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', '-movflags', '+faststart', '-metadata', `title=${plan.name}`, `${to}.part.mp4`); renameSync(`${to}.part.mp4`, to);
writeFileSync('data/film.json', JSON.stringify({ file: to, key, sound: soundKey(), passes, size: statSync(to).size })); say.done(`the film is ${to} (${(statSync(to).size / 1e6).toFixed(0)} MB). Next: npm run verify`); process.exit(0);
