// The recorded terminal, painted as live text, so it stays sharp at any camera distance. Colours too faint for film are
// lifted; the text is untouched.
import { CELL } from './camera';
import { CURSOR, frameAt, type Cast } from './cast';
import { readable } from './colour';
import { NIGHT, type Terminal } from './plan';

const { w: W, h: H, fs: FS } = CELL, FG = '#edece7', MONO = '"Geist Mono Variable", Menlo, monospace';
export const monoFonts = () => Promise.all([`420 ${FS}px "Geist Mono Variable"`, `640 ${FS}px "Geist Mono Variable"`, `italic 420 ${FS}px "Geist Mono Variable"`].map((f) => document.fonts.load(f)));

const lifted = new Map<string, string>(), lift = (fg: string, bg: string) => { let c = lifted.get(fg + bg); if (!c) lifted.set(fg + bg, (c = readable(fg, bg))); return c; };

// Box drawing as shapes: fonts leave gaps between rows. l r u d: arms of the character; R: round corner.
const ARMS: Record<string, string> = { '─': 'lr', '│': 'ud', '├': 'udr', '┤': 'udl', '┬': 'lrd', '┴': 'lru', '┼': 'lrud', '╭': 'Rrd', '╮': 'Rld', '╰': 'Rru', '╯': 'Rlu', '┌': 'rd', '┐': 'ld', '└': 'ru', '┘': 'lu', '━': 'lr', '┃': 'ud' };
const DOUBLE: Record<string, string> = { '═': 'lr', '║': 'ud', '╔': 'rd', '╗': 'ld', '╚': 'ru', '╝': 'lu' };
const box = (ch: string, n: number) => {
  const w = W * n, mx = W / 2, my = H / 2, a = ARMS[ch], d = DOUBLE[ch], R = 11, o = 4, X = (k: number) => mx + k * o, Y = (k: number) => my + k * o;
  if (a === 'lr') return `M0 ${my}H${w}`;
  if (ch === '═') return `M0 ${my - o}H${w}M0 ${my + o}H${w}`;
  if (a) return a[0] === 'R' ? (a === 'Rrd' ? `M${W} ${my}H${mx + R}Q${mx} ${my} ${mx} ${my + R}V${H}` : a === 'Rld' ? `M0 ${my}H${mx - R}Q${mx} ${my} ${mx} ${my + R}V${H}` : a === 'Rru' ? `M${W} ${my}H${mx + R}Q${mx} ${my} ${mx} ${my - R}V0` : `M0 ${my}H${mx - R}Q${mx} ${my} ${mx} ${my - R}V0`) : [...a].map((k) => `M${mx} ${my}${k === 'l' ? 'H0' : k === 'r' ? `H${W}` : k === 'u' ? 'V0' : `V${H}`}`).join('');
  return d === 'ud' ? `M${X(-1)} 0V${H}M${X(1)} 0V${H}` : d === 'rd' ? `M${W} ${Y(-1)}H${X(-1)}V${H}M${W} ${Y(1)}H${X(1)}V${H}` : d === 'ld' ? `M0 ${Y(-1)}H${X(1)}V${H}M0 ${Y(1)}H${X(-1)}V${H}` : d === 'ru' ? `M${W} ${Y(1)}H${X(-1)}V0M${W} ${Y(-1)}H${X(1)}V0` : `M0 ${Y(1)}H${X(1)}V0M0 ${Y(-1)}H${X(-1)}V0`;
};

/** Paints rows `y0`..`y1` at an instant, in units of 19.2 x 43 per cell. `ink`: one colour for all text, no grounds. */
export const paint = (g: CanvasRenderingContext2D, cast: Cast, T: Terminal, t: number, y0: number, y1: number, o: { ink?: string; alpha?: (row: number) => number } = {}) => {
  const f = frameAt(cast, t); g.textBaseline = 'alphabetic';
  for (let y = Math.max(0, y0); y <= Math.min(cast.rows - 1, y1); y++) {
    const A = o.alpha?.(y) ?? 1; if (A <= 0) continue;
    let ground: string | null = null;
    for (const [x, si, s] of cast.pool[f.r[y]]) {
      const [fg, own, bold, dim, italic, under] = cast.styles[si], chars = [...s], bg: string | null = own === CURSOR && chars.length === 1 ? ground : own; ground = bg; // the slab is the cursor, so the app's own is left out
      const color = o.ink ?? ((own && T.on[own]) || T.colors[fg ?? FG] || (Object.keys(T.colors).length ? fg ?? FG : lift(fg ?? FG, bg ?? NIGHT)));
      if (bg && !o.ink) { g.globalAlpha = A; g.fillStyle = bg; g.fillRect(x * W - 0.3, y * H - 0.3, chars.length * W + 0.6, H + 0.6); }
      g.globalAlpha = A * (dim ? 0.62 : 1); g.fillStyle = g.strokeStyle = color; g.font = `${italic ? 'italic ' : ''}${bold ? 640 : 420} ${FS}px ${MONO}`;
      for (let i = 0; i < chars.length; ) {
        const ch = chars[i], X = (x + i) * W; let j = i + 1;
        if (ch === ' ') { i++; continue; }
        if (ch === '█') { while (chars[j] === ch) j++; g.fillRect(X, y * H, (j - i) * W + 0.4, H + 0.4); }
        else if (ch in ARMS || ch in DOUBLE) { while ((ARMS[ch] === 'lr' || ch === '═') && chars[j] === ch) j++; g.save(); g.translate(X, y * H); g.lineWidth = ch === '━' || ch === '┃' ? 3.4 : 1.8; g.stroke(new Path2D(box(ch, j - i))); g.restore(); }
        else { const ascii = ch.charCodeAt(0) < 127; if (ascii) while (j < chars.length && chars[j].charCodeAt(0) < 127) j++; const str = chars.slice(i, j).join(''); g.fillText(str, X, y * H + H / 2 + FS * 0.355); if (under) g.fillRect(X, y * H + H / 2 + FS * 0.52, str.trimEnd().length * W, 1.6); }
        i = j;
      }
    }
  }
  g.globalAlpha = 1;
};
