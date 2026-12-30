// How well two colours can be told apart, and the nearest one that can be read.
const part = (c: string, i: number) => parseInt(c.slice(i, i + 2), 16);
export const lum = (c: string) => { const v = [1, 3, 5].map((i) => { const x = part(c, i) / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
/** 1 (the same) to 21 (black on white). */
export const contrast = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
export const mix = (a: string, b: string, p: number) => '#' + [1, 3, 5].map((i) => Math.round(part(a, i) * (1 - p) + part(b, i) * p).toString(16).padStart(2, '0')).join('');
/** The nearest tone of `fg` whose contrast on `bg` is at least `min`. */
export const readable = (fg: string, bg: string, min = 5) => { const to = lum(bg) < 0.2 ? '#ffffff' : '#000000'; for (let p = 0; p < 1; p += 0.02) { const c = mix(fg, to, p); if (contrast(c, bg) >= min) return c; } return to; };
