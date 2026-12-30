// The four typefaces a film can have. The typeface changes a film's whole character. `up`, `down`, `cap`: ascent, descent
// and height of the capitals, in em; `track`: added to the spacing of the letters; `stretch` stands in front of the size.
export type Face = { family: string; file: string; axes: Record<string, number>; /** words */ weight: number; /** names */ strong: number; /** notes */ light: number; stretch: string; track: number; up: number; down: number; cap: number };
export const FACES = {
  modern: { family: 'Geist Variable', file: 'geist/files/geist-latin-wght-normal.woff2', axes: {}, weight: 500, strong: 560, light: 440, stretch: '', track: 0, up: 1.005, down: 0.295, cap: 0.71 },
  classic: { family: 'Literata Variable', file: 'literata/files/literata-latin-opsz-normal.woff2', axes: { opsz: 72 }, weight: 460, strong: 500, light: 420, stretch: '', track: 0.006, up: 1.177, down: 0.308, cap: 0.73 },
  friendly: { family: 'Outfit Variable', file: 'outfit/files/outfit-latin-wght-normal.woff2', axes: {}, weight: 500, strong: 540, light: 400, stretch: '', track: 0.014, up: 1, down: 0.26, cap: 0.7 },
  loud: { family: 'Archivo Variable', file: 'archivo/files/archivo-latin-wdth-normal.woff2', axes: { wdth: 125 }, weight: 800, strong: 840, light: 560, stretch: 'expanded ', track: 0.012, up: 0.878, down: 0.21, cap: 0.686 },
} satisfies Record<string, Face>;
export type FaceName = keyof typeof FACES;
/** Where the baseline of a line of words is, in em below the top of the line; the same for every typeface. */
export const BASE = 0.885, lower = (f: Face) => BASE - (1.06 + f.up - f.down) / 2;
