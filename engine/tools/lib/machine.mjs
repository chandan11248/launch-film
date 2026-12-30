// What this computer can do: which way of drawing 3D works in the browser and is fastest, and how many pictures can be drawn
// at the same time. Measured once, kept in ~/.cache/launch-film/machine.json.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { browser } from './browser.mjs';
import { CACHE, say } from './say.mjs';

const FLAGS = { angle: ['--use-gl=angle'], 'angle-egl': ['--use-gl=angle', '--use-angle=gl-egl'], swangle: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] };
const test = () => { // draws the kind of picture the film is made of: float targets, a heavy shader, read back to be sure
  const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const g = c.getContext('webgl2'); if (!g) return null; const info = g.getExtension('WEBGL_debug_renderer_info'), name = info ? g.getParameter(info.UNMASKED_RENDERER_WEBGL) : 'unknown'; if (!g.getExtension('EXT_color_buffer_float') || g.getParameter(g.MAX_TEXTURE_SIZE) < 4096) return { name, ms: null };
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }, p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(q,0,1);}')); g.attachShader(p, sh(g.FRAGMENT_SHADER, '#version 300 es\nprecision highp float;out vec4 o;uniform float k;void main(){vec2 q=gl_FragCoord.xy/1080.;float s=0.;for(int i=0;i<24;i++){q=vec2(q.x*q.x-q.y*q.y,2.*q.x*q.y)*.7+k;s+=sin(q.x)+cos(q.y);}o=vec4(s);}')); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return { name, ms: null }; g.useProgram(p);
  const t = g.createTexture(), f = g.createFramebuffer(); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, 1, g.RGBA16F, 1920, 1080); g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) return { name, ms: null };
  g.viewport(0, 0, 1920, 1080); const px = new Float32Array(4), draw = (n) => { const a = performance.now(); for (let i = 0; i < n; i++) { g.uniform1f(g.getUniformLocation(p, 'k'), i / n); g.drawArrays(g.TRIANGLES, 0, 3); } g.readPixels(9, 9, 1, 1, g.RGBA, g.FLOAT, px); return (performance.now() - a) / n; }; draw(1); const one = draw(2); return { name, ms: one > 40 ? one : draw(30) };
};
/** How many GB can be used right now without squeezing the other programs. */
export const free = () => {
  if (process.platform !== 'darwin') return (process.availableMemory?.() ?? os.freemem()) / 2 ** 30;
  const t = spawnSync('vm_stat', { encoding: 'utf8' }).stdout ?? '', size = +(/page size of (\d+)/.exec(t)?.[1] ?? 0), pages = ['Pages free', 'Pages speculative', 'Pages purgeable', 'File-backed pages'].reduce((n, k) => n + +(t.split(`${k}:`)[1]?.trim().split('.')[0] ?? 0), 0);
  return size && pages ? (pages * size) / 2 ** 30 : os.totalmem() / 2 ** 31;
};
/** The same, but never so much at once that other programs run out of memory: one picture needs about 1.5 GB (measured), and 4 GB stay free. */
export const gentle = async () => { const m = await machine(), n = Math.max(1, Math.min(m.tabs, Math.floor((free() - 4) / 1.5))); if (n < m.tabs) say.note(`other programs use most of the memory, so ${n} picture${n > 1 ? 's are' : ' is'} drawn at a time instead of ${m.tabs}. Closing some of them makes it faster`); return { ...m, tabs: n, most: m.tabs }; };
export const machine = async (again = false) => {
  const f = join(CACHE, 'machine.json'); if (!again && existsSync(f)) return JSON.parse(readFileSync(f, 'utf8'));
  const path = await browser(); let best = null, why = '';
  for (const gl of process.platform === 'darwin' ? ['angle', 'swangle'] : ['angle-egl', 'angle', 'swangle']) {
    try { const w = await chromium.launch({ executablePath: path, args: [...FLAGS[gl], '--ignore-gpu-blocklist'], timeout: 40000 }), p = await w.newPage(), r = await p.evaluate(test); await w.close(); if (r?.ms && (!best || r.ms < best.ms * 0.8)) best = { gl: /swiftshader/i.test(r.name) ? 'swangle' : gl, ms: +r.ms.toFixed(2), gpu: r.name }; /* this browser falls back to software by itself, the one that draws the film has to be told */ } catch (e) { why = e.message; }
    if (best && best.ms < 8) break;
  }
  if (!best) say.stop(`The browser cannot draw 3D on this computer${why ? `: ${why.split('\n').slice(0, 4).join(' ')}` : ''}`, process.platform === 'linux' ? 'install what the browser needs: npx playwright-core install-deps chromium-headless-shell (or: sudo apt-get install -y libnss3 libatk-bridge2.0-0 libdrm2 libxkbcommon0 libgbm1 libasound2), then run: npm run doctor' : 'update the graphics driver and the system, then run: npm run doctor');
  const soft = /swiftshader|llvmpipe|software/i.test(best.gpu) || best.ms > 60, ram = os.totalmem() / 2 ** 30, cores = os.cpus().length, tabs = soft ? Math.max(1, Math.min(2, Math.floor(cores / 4))) : Math.max(1, Math.min(6, Math.floor(cores / 2), Math.floor(ram / 3.8)));
  const m = { ...best, soft, tabs, cores, ram: Math.round(ram) }; mkdirSync(CACHE, { recursive: true }); writeFileSync(f, JSON.stringify(m, null, 1)); return m;
};
