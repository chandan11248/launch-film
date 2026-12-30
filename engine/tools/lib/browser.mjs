// The browser that draws the film and takes pictures of the app. It is fetched once (140 MB) and shared by all films.
import { existsSync, lstatSync, mkdirSync, readdirSync, renameSync, rmSync, symlinkSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { ensureBrowser } from '@remotion/renderer';
import { chromium } from 'playwright-core';
import { CACHE, say } from './say.mjs';

const own = resolve('node_modules/.remotion'), shared = join(CACHE, 'browser'), link = existsSync(own) && lstatSync(own).isSymbolicLink(); // where Remotion looks, and where it is kept
if (!link && existsSync('node_modules')) { mkdirSync(dirname(shared), { recursive: true }); if (existsSync(own)) { if (existsSync(shared) && readdirSync(shared).length) rmSync(own, { recursive: true }); else { rmSync(shared, { recursive: true, force: true }); renameSync(own, shared); } } mkdirSync(shared, { recursive: true }); rmSync(own, { force: true }); symlinkSync(shared, own, 'dir'); }
/** The path of the browser; fetches it if it is not there yet. */
export const browser = async () => { let seen = 0; const b = await ensureBrowser({ logLevel: 'error', onBrowserDownload: () => { console.log('      fetching the browser that draws the film (140 MB, only once)'); return { version: null, onProgress: ({ percent }) => { if (percent >= seen + 0.25) { seen = percent; console.log(`      ${Math.round(percent * 100)} %`); } } }; } }).catch((e) => ({ why: e.message })); if (!b.path) say.stop(`The browser that draws the film could not be fetched${b.why ? `: ${b.why}` : ''}`, 'check the internet connection and run: npm run doctor'); return b.path; };
export const headless = async () => chromium.launch({ executablePath: await browser(), args: ['--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none'] });
