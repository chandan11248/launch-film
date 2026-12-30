// Reading a recorded terminal session: every state its screen went through, cell by cell, with real times.
type Run = [number, number, string]; // column, style, text
export type Cast = {
  cols: number; rows: number; /** text colour, ground, bold, dim, italic, underlined */ styles: [string | null, string | null, number, number, number, number][];
  /** every different row that ever appeared */ pool: Run[][]; /** at second t the screen shows rows r (indexes into pool), cursor at c */ frames: { t: number; r: number[]; c?: [number, number] }[];
  marks: [number, string][]; inputs: [number, string][];
};
export const CURSOR = '#edece7';

export const frameAt = (c: Cast, t: number) => { let lo = 0, hi = c.frames.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (c.frames[m].t <= t) lo = m; else hi = m - 1; } return c.frames[lo]; };
/** A row as plain text. */
export const rowText = (c: Cast, r: number) => { const a = new Array<string>(c.cols).fill(' '); for (const [x, , s] of c.pool[r]) [...s].forEach((ch, i) => { a[x + i] = ch; }); return a.join(''); };
/** The row that holds `text` at an instant, or -1. */
export const rowWith = (c: Cast, t: number, text: string) => frameAt(c, t).r.findIndex((r) => rowText(c, r).includes(text));
/** The cell the cursor is in: many apps draw their own (one light cell); else it is the terminal's. */
export const cursorAt = (c: Cast, t: number): readonly [number, number] => {
  const f = frameAt(c, t);
  for (let y = 0; y < c.rows; y++) for (const [x, s, w] of c.pool[f.r[y]]) if (c.styles[s][1] === CURSOR && [...w].length === 1) return [x, y];
  return f.c ?? [0, 0];
};
