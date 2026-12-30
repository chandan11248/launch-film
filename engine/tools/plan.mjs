// npm run plan: works out the whole film from film.json, the voice and the footage. The planner is written in TypeScript and
// shares its maths with the picture; this builds it and runs it.
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { buildSync } from 'esbuild';
const run = (f) => { const r = spawnSync(process.execPath, [f, ...process.argv.slice(2)], { stdio: 'inherit' }); if (r.status !== 0) process.exit(r.status ?? 1); };
mkdirSync('node_modules/.cache', { recursive: true }); mkdirSync('data', { recursive: true });
buildSync({ entryPoints: ['tools/plan.ts'], bundle: true, platform: 'node', format: 'cjs', outfile: 'node_modules/.cache/plan.cjs', logLevel: 'error' });
run('tools/logo.mjs'); run('node_modules/.cache/plan.cjs');
