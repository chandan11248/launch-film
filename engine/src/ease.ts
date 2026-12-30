// Every curve in the film. Nothing overshoots and nothing bounces: things arrive fast and settle, or leave slowly and go.
import { Easing } from 'remotion';

const b = Easing.bezier;
export const E = {
  arrive: b(0.16, 1, 0.3, 1), leave: b(0.7, 0, 0.84, 0), smooth: b(0.45, 0, 0.35, 1), swoop: b(0.6, 0, 0.1, 1), hand: b(0.5, 0, 0.2, 1), glide: b(0.5, 0, 0.15, 1),
  dive: b(0.72, 0, 0.9, 0.32), emerge: b(0.1, 0.7, 0.12, 1), open: b(0.3, 0.3, 0.12, 1), crane: b(0.55, 0, 0.18, 1), ink: b(0.45, 0, 0.25, 1), push: b(0.33, 0.33, 0.6, 1), even: Easing.linear, fall: b(0.55, 0, 0.9, 0.6),
};
export type Ease = keyof typeof E;
/** 0..1: how far a move that starts at `at` and takes `len` seconds has come at second `t`. */
export const span = (t: number, at: number, len: number, e: Ease = 'smooth') => E[e](Math.min(1, Math.max(0, (t - at) / len)));
/** The same with a plain S-curve. */
export const ramp = (t: number, a: number, z: number) => { const p = Math.min(1, Math.max(0, (t - a) / (z - a))); return p * p * (3 - 2 * p); };

/** A smooth curve through [second, value] keys that never overshoots (Fritsch-Carlson), so speeds join without a corner. */
export const curve = (k: ReadonlyArray<readonly [number, number]>) => {
  const n = k.length;
  const d = k.slice(1).map((p, i) => (p[1] - k[i][1]) / (p[0] - k[i][0]));
  const m = k.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i])));
  return (t: number) => {
    if (t <= k[0][0]) return k[0][1];
    if (t >= k[n - 1][0]) return k[n - 1][1];
    let i = 0;
    while (t > k[i + 1][0]) i++;
    const h = k[i + 1][0] - k[i][0], u = (t - k[i][0]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * k[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * k[i + 1][1] + (u3 - u2) * h * m[i + 1];
  };
};
