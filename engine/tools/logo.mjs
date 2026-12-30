// Prepares the logo named in film.json, and every symbol that stands in the film as a thing. A mark made of a few strokes is
// drawn on the last picture like a pen would; any other one is cut free from its background and spreads like ink. Writes
// data/logo.json, data/marks.json and the pictures in public/. Runs by itself with `npm run plan`.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { headless } from './lib/browser.mjs';
import { json } from './lib/key.mjs';
import { say } from './lib/say.mjs';

const MIME = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' }, film = json('film.json') ?? {}, { logo, accent = '' } = film, dark = film.look?.floor === 'night';
const file = (f, what) => { const mime = MIME[extname(f).toLowerCase()]; if (!existsSync(f)) say.stop(`${what} ${f} does not exist`, 'write its path as seen from this folder, or leave it out'); if (!mime) say.stop(`${what} is a ${extname(f) || 'strange'} file`, 'use an SVG or a PNG with a transparent background'); return { bytes: readFileSync(f), mime }; };
const print = (bytes, ...more) => createHash('sha256').update(bytes).update(JSON.stringify(['2', dark, ...more])).digest('hex').slice(0, 16);
let tab = null; const page = async () => { if (!tab) { const b = await headless(), p = await b.newPage(); await p.route('**/*', (r) => r.abort()); tab = { b, p }; } return tab.p; }; // a foreign file may load nothing

/** An SVG without a size is given one, or the browser would guess. */
const sized = (s) => { const m = s.match(/<svg[^>]*>/); if (!m) return s; const t = m[0], v = t.match(/viewBox\s*=\s*["']\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)/); if (!v || /\swidth\s*=\s*["']\d/.test(t)) return s; return s.replace(t, t.replace(/\s(width|height)\s*=\s*["'][^"']*["']/g, '').replace('<svg', `<svg width="${v[1]}" height="${v[2]}"`)); };
const url = ({ bytes, mime }) => `data:${mime};base64,${(mime === MIME['.svg'] ? Buffer.from(sized(bytes.toString('utf8'))) : bytes).toString('base64')}`;

/** Only strokes, and at most one full dot? Then it can be drawn like with a pen. */
const strokes = async ({ bytes, mime }) => mime !== MIME['.svg'] ? null : (await page()).evaluate((source) => {
  const doc = new DOMParser().parseFromString(source, 'image/svg+xml'), root = doc.documentElement; if (root.nodeName !== 'svg' || root.querySelector('script,foreignObject,style,[transform],image,text,mask,clipPath,use,linearGradient,radialGradient')) return null;
  for (const e of [root, ...root.querySelectorAll('*')]) for (const a of [...e.attributes]) if (/^on|href$/i.test(a.name)) e.removeAttribute(a.name); document.body.replaceChildren(document.importNode(root, true)); const s = document.querySelector('svg');
  const v = s.viewBox.baseVal, box = v && v.width ? v : { x: 0, y: 0, width: s.width.baseVal.value, height: s.height.baseVal.value }, k = 32 / Math.max(box.width, box.height), dx = (32 - box.width * k) / 2 - box.x * k, dy = (32 - box.height * k) / 2 - box.y * k;
  const X = (x) => +(x * k + dx).toFixed(3), Y = (y) => +(y * k + dy).toFixed(3), hex = (c) => { const m = c.match(/[\d.]+/g); return m ? '#' + m.slice(0, 3).map((x) => Math.round(+x).toString(16).padStart(2, '0')).join('') : null; }, out = { strokes: [], dot: null };
  for (const e of s.querySelectorAll('path,line,polyline,polygon,circle,ellipse,rect')) { const c = getComputedStyle(e), filled = c.fill !== 'none' && !c.fill.includes('rgba(0, 0, 0, 0)'), lined = c.stroke !== 'none' && parseFloat(c.strokeWidth) > 0;
    if (e.tagName === 'circle' && filled && !lined) { if (out.dot) return null; out.dot = [X(e.cx.baseVal.value), Y(e.cy.baseVal.value), +(e.r.baseVal.value * k).toFixed(3)]; out.dotColor = hex(c.fill); continue; } if (filled || !lined || !e.getTotalLength) return null;
    const L = e.getTotalLength(), n = 48; if (e.tagName === 'path' && (e.getAttribute('d').match(/m/gi) ?? []).length > 1) return null; let d = ''; for (let i = 0; i <= n; i++) { const p = e.getPointAtLength((L * i) / n); d += `${i ? 'L' : 'M'}${X(p.x)} ${Y(p.y)}`; } if (e.tagName === 'path' && k === 1 && !dx && !dy) d = e.getAttribute('d'); out.strokes.push({ d, color: hex(c.stroke), width: +(parseFloat(c.strokeWidth) * k).toFixed(3), length: L * k }); }
  if (!out.strokes.length || out.strokes.length > 8) return null; return out;
}, bytes.toString('utf8').replace(/<!DOCTYPE[^>]*(\[[\s\S]*?\])?\s*>/g, ''));

/** Cuts a mark free: a plain background is taken away, black or white parts that would vanish on the floor turn round, empty edges go. */
const cut = async (f, what) => {
  const r = await (await page()).evaluate(async ([src, dark]) => {
    const i = new Image(); await new Promise((ok, no) => { i.onload = ok; i.onerror = () => no(new Error('the logo cannot be read')); i.src = src; }); const w0 = i.naturalWidth || 300, h0 = i.naturalHeight || 300, k = 2048 / Math.max(w0, h0), w = Math.round(w0 * k), h = Math.round(h0 * k), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, w, h); const D = g.getImageData(0, 0, w, h), d = D.data, at = (x, y) => (y * w + x) * 4;
    const near = (q, f) => { const x = q % w; if (x > 0) f(q - 1); if (x < w - 1) f(q + 1); if (q >= w) f(q - w); if (q < w * (h - 1)) f(q + w); };
    const corners = [at(1, 1), at(w - 2, 1), at(1, h - 2), at(w - 2, h - 2)], solid = corners.every((q) => d[q + 3] > 250 && Math.abs(d[q] - d[corners[0]]) + Math.abs(d[q + 1] - d[corners[0] + 1]) + Math.abs(d[q + 2] - d[corners[0] + 2]) < 18); let cleaned = false;
    if (solid) { const [R, G, B] = [d[corners[0]], d[corners[0] + 1], d[corners[0] + 2]], seen = new Uint8Array(w * h), todo = []; for (let x = 0; x < w; x++) todo.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) todo.push(y * w, y * w + w - 1); while (todo.length) { const q = todo.pop(); if (seen[q]) continue; seen[q] = 1; const o = q * 4, far = Math.abs(d[o] - R) + Math.abs(d[o + 1] - G) + Math.abs(d[o + 2] - B); if (far > 150) continue; d[o + 3] = far < 24 ? 0 : Math.min(d[o + 3], Math.round((far / 150) * 255)); if (far < 120) near(q, (n) => todo.push(n)); } cleaned = true; }
    // black letters on a dark floor become light, white ones on paper become dark; what lies inside a coloured shape stays
    const lum = (o) => (0.2126 * d[o] + 0.7152 * d[o + 1] + 0.0722 * d[o + 2]) / 255, grey = (o) => Math.max(d[o], d[o + 1], d[o + 2]) - Math.min(d[o], d[o + 1], d[o + 2]) < 34, lost = (o) => d[o + 3] > 24 && grey(o) && (dark ? lum(o) < 0.5 : lum(o) > 0.86), done = new Uint8Array(w * h); let turned = 0;
    for (let s = 0; s < w * h; s++) { if (done[s] || !lost(s * 4)) continue; const part = [s]; done[s] = 1; let open = 0, shut = 0; for (let j = 0; j < part.length; j++) near(part[j], (n) => { if (done[n] === 1) return; const o = n * 4; if (d[o + 3] <= 24) open++; else if (lost(o)) { done[n] = 1; part.push(n); } else shut++; }); if (open <= shut || part.length < 12) continue; turned += part.length; for (const q of part) { const o = q * 4, l = Math.round(255 * (dark ? 0.965 - lum(o) * 0.6 : 0.08 + (1 - lum(o)) * 0.6)); d[o] = l; d[o + 1] = l; d[o + 2] = l; } }
    let x0 = w, x1 = 0, y0 = h, y1 = 0, n = 0, light = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = at(x, y); if (d[o + 3] > 24) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); n++; light += lum(o); } } if (!n) return { empty: true }; g.putImageData(D, 0, 0); const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext('2d').drawImage(c, -x0, -y0); return { png: o.toDataURL('image/png'), aspect: o.width / o.height, small: Math.max(w0, h0) < 300 && !src.startsWith('data:image/svg'), light: light / n, cleaned, turned: turned > n * 0.02 };
  }, [url(f), dark]);
  if (r.empty) say.stop(`${what} is empty`, 'use a file that shows it on a transparent background'); if (dark ? r.light < 0.09 : r.light > 0.9) say.stop(`${what} is almost ${dark ? 'black' : 'white'} and cannot be seen on this floor`, `use its ${dark ? 'light' : 'dark'} or coloured version, or another floor: npm run set -- look.floor ${dark ? 'paper' : 'night'}`);
  if (r.small) say.note(`${what}: the file is small and may look soft; an SVG is best`); return { ...r, png: Buffer.from(r.png.split(',')[1], 'base64') };
};

mkdirSync('data', { recursive: true }); mkdirSync('public/marks', { recursive: true });
if (!logo) rmSync('data/logo.json', { force: true });
else { const f = file(logo, 'The logo'), id = print(f.bytes, accent);
  if (json('data/logo.json')?.id !== id) { const s = await strokes(f);
    if (s) { // two long open strokes and a dot can carry the whole floor plan of the room
      const long = s.strokes, plan = long.length === 2 && !!s.dot && long[0].length >= 24 && long[1].length >= 16, near = (c) => (c === accent.toLowerCase() ? 'accent' : c); writeFileSync('data/logo.json', JSON.stringify({ id, kind: 'strokes', aspect: 1, strokes: long.map(({ length: _, ...x }) => ({ ...x, color: near(x.color) })), dot: s.dot, plan })); console.log(`logo: ${long.length} strokes${s.dot ? ' and a dot' : ''}, drawn like a pen${plan ? '; the room is built along them' : ''}`);
    } else { const r = await cut(f, 'The logo'); writeFileSync('public/logo.png', r.png); writeFileSync('data/logo.json', JSON.stringify({ id, kind: 'image', file: 'logo.png', aspect: +r.aspect.toFixed(4) })); console.log(`logo: cut free${r.cleaned ? ' from its background' : ''}, ${r.aspect.toFixed(2)} times as wide as high${r.turned ? `; what would vanish on the ${dark ? 'dark' : 'light'} floor is ${dark ? 'light' : 'dark'} now` : ''}; it spreads like ink`); } } }
// the symbols that stand in the film as things
const had = json('data/marks.json') ?? {}, marks = {}, asked = (film.room?.lines ?? []).filter((l) => l?.do === 'symbol').map((l) => l.image ?? logo).filter((f) => typeof f === 'string' && existsSync(f) && MIME[extname(f).toLowerCase()]);
for (const f of new Set(asked)) { const x = file(f, 'The symbol'), id = print(x.bytes); if (had[f]?.id === id && existsSync(`public/${had[f].image}`)) { marks[f] = had[f]; continue; } const r = await cut(x, `The symbol ${f}`); marks[f] = { id, image: `marks/${id}.png`, aspect: +r.aspect.toFixed(4) }; writeFileSync(`public/${marks[f].image}`, r.png); }
if (JSON.stringify(had) !== JSON.stringify(marks)) writeFileSync('data/marks.json', JSON.stringify(marks)); await tab?.b.close();
