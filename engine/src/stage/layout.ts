// Where things stand in the scenes of the stage, as pure maths: the planner needs it for camera, block and sound, the
// picture for drawing. Nothing is random: the same numbers come out every time.
export type P2 = [number, number];
/** A number from 0 to 1 that looks random and is always the same for the same i. */
export const rnd = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7 + 74.7) * 43758.5453; return x - Math.floor(x); };

// ---- maze: a labyrinth and the way through it ---------------------------------------------------------------------------------
export const MAZE = { cols: 13, rows: 6, cell: 0.86, h: 0.4 };
const { cols: C, rows: Rw, cell } = MAZE;
/** The middle of a cell, measured from the middle of the maze. */
export const cellAt = (i: number, j: number): P2 => [(i - (C - 1) / 2) * cell, (j - (Rw - 1) / 2) * cell];
export const maze = (() => {
  const open = new Set<string>(), seen = new Set<number>([0]), key = (a: number, b: number) => `${Math.min(a, b)}-${Math.max(a, b)}`, from = new Map<number, number>(), start = 2 * C, stack = [start]; seen.clear(); seen.add(start); let n = 0;
  while (stack.length) { const a = stack[stack.length - 1], i = a % C, j = Math.floor(a / C), next = ([[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]] as P2[]).filter(([x, y]) => x >= 0 && y >= 0 && x < C && y < Rw && !seen.has(y * C + x)); if (!next.length) { stack.pop(); continue; } const [x, y] = next[Math.floor(rnd(++n, 3) * next.length)], b = y * C + x; open.add(key(a, b)); seen.add(b); from.set(b, a); stack.push(b); }
  const way: number[] = [], exit = 3 * C + C - 1; for (let a: number | undefined = exit; a !== undefined; a = from.get(a)) way.unshift(a);
  /** walls: middle, and whether they run along x */
  const walls: { x: number; z: number; along: boolean }[] = [], x0 = (-C / 2) * cell, z0 = (-Rw / 2) * cell;
  for (let j = 0; j <= Rw; j++) for (let i = 0; i < C; i++) if (j === 0 || j === Rw || !open.has(key((j - 1) * C + i, j * C + i))) walls.push({ x: x0 + (i + 0.5) * cell, z: z0 + j * cell, along: true });
  for (let i = 0; i <= C; i++) for (let j = 0; j < Rw; j++) if (i === 0 ? j !== 2 : i === C ? j !== 3 : !open.has(key(j * C + i - 1, j * C + i))) walls.push({ x: x0 + i * cell, z: z0 + (j + 0.5) * cell, along: false });
  return { walls, way: way.map((a) => cellAt(a % C, Math.floor(a / C))) };
})();

// ---- order: sheets lie about, then in rows ------------------------------------------------------------------------------------------
export const SHEET = { w: 0.66, h: 0.9, cols: 11, rows: 5, /** the block's way: from -way to way, this long */ way: 5.1, len: 1.9 };
/** When the block, which speeds up and slows down again, passes a place on its way. */
const passes = (x: number) => { const y = Math.min(1, Math.max(0, (x + SHEET.way) / (2 * SHEET.way))); return SHEET.len * (0.5 - Math.sin(Math.asin(1 - 2 * y) / 3)); };
export const sheets = Array.from({ length: SHEET.cols * SHEET.rows }, (_, i) => {
  const c = i % SHEET.cols, r = Math.floor(i / SHEET.cols), x = (c - (SHEET.cols - 1) / 2) * 0.8, z = (r - (SHEET.rows - 1) / 2) * 1.06, a = rnd(i, 1) * Math.PI * 2, q = Math.sqrt(rnd(i, 2));
  return { x, z, /** where it lies before */ x0: Math.cos(a) * q * 4.5, z0: Math.sin(a) * q * 2.5 + 0.15, turn: (rnd(i, 4) - 0.5) * 5, y: 0.004 + 0.0045 * i, tilt: (rnd(i, 5) - 0.5) * 0.16, late: passes(x) - 0.12 + Math.abs(z - 0.53) * 0.05 + rnd(i, 6) * 0.1, kind: Math.floor(rnd(i, 7) * 5) };
});

// ---- crowd: all do the same, one does not -------------------------------------------------------------------------------------------
export const CROWD = { cols: 17, rows: 8, gap: 0.86, me: [9, 4] as P2 };
export const crowd = Array.from({ length: CROWD.cols * CROWD.rows }, (_, i) => { const c = i % CROWD.cols, r = Math.floor(i / CROWD.cols); return { c, r, x: (c - (CROWD.cols - 1) / 2) * CROWD.gap, z: (r - (CROWD.rows - 1) / 2) * CROWD.gap }; });
export const me = crowd[CROWD.me[1] * CROWD.cols + CROWD.me[0]];

// ---- grow: one becomes two, two become four ------------------------------------------------------------------------------------------
export const GROW = { x: 0.62, z: 0.8 };
/** After n splits there are 2^n. Every split moves the new half along x or z; the whole stays round the first one. */
export const splitAt = (k: number): { x: number; z: number } => { const along = k % 2 === 0, n = Math.floor(k / 2), s = 2 ** n * (n % 2 ? -1 : 1); return along ? { x: s * GROW.x, z: 0 } : { x: 0, z: -s * GROW.z }; };

// ---- wave: a field of pins that becomes a word -----------------------------------------------------------------------------------------
export const PINS = { cols: 104, rows: 34, gap: 0.112 };

// ---- photos: the white margin of a print, and the strip below the picture for its caption ------------------------------------------
export const PRINTS = { margin: 0.09, foot: 0.34 };
