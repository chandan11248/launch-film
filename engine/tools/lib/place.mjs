// One place in film.json, terminal.json or shots.json, written as a path: terminal.2.show is "show" in the second line of the
// terminal scene. A number means one of the lines of a scene, or one of the steps of a recording or a screen, counted from 1.
const inner = (o) => (!o || Array.isArray(o) ? o : [o.lines, o.steps].find(Array.isArray) ?? o);
const counts = (o, k) => /^\d+$/.test(k) && Array.isArray(inner(o)), down = (o, k) => (counts(o, k) ? inner(o)[k - 1] : o?.[k]);
export const get = (o, path) => path.split('.').reduce(down, o);
/** Puts a value there; without a value the field or the line is taken out. False when there is no such place. */
export const put = (o, path, v) => {
  const way = path.split('.'), k = way.pop(); let p = way.reduce(down, o); if (!p || typeof p !== 'object') return false;
  if (counts(p, k)) { p = inner(p); if (+k < 1 || (v === undefined && +k > p.length)) return false; if (v === undefined) p.splice(k - 1, 1); else p[Math.min(k - 1, p.length)] = v; } else if (v === undefined) delete p[k]; else p[k] = v; return true;
};
const one = (x) => (Array.isArray(x) ? `[${x.map(one).join(', ')}]` : x && typeof x === 'object' ? `{ ${Object.entries(x).map(([k, y]) => `${JSON.stringify(k)}: ${one(y)}`).join(', ')} }` : JSON.stringify(x));
const deep = (x) => (x && typeof x === 'object' ? 1 + Math.max(0, ...Object.values(x).map(deep)) : 0);
/** JSON as one likes to read it: every line of the film in one row. */
export const pretty = (v, pad = '') => { if (deep(v) <= 2 && !(Array.isArray(v) && deep(v) === 2 && !Array.isArray(v[0]))) return one(v); const in_ = `${pad}  `, list = Array.isArray(v), rows = list ? v.map((x) => in_ + pretty(x, in_)) : Object.entries(v).map(([k, x]) => `${in_}${JSON.stringify(k)}: ${pretty(x, in_)}`); return `${list ? '[' : '{'}\n${rows.join(',\n')}\n${pad}${list ? ']' : '}'}`; };
/** Of several texts the one that is most like another, or null when none is like it: a proposal for a text that was not found. */
export const closest = (text, list) => { const g = (s) => new Set(Array.from({ length: Math.max(1, s.length - 1) }, (_, i) => s.toLowerCase().slice(i, i + 2))), a = g(text); let top = null, most = 0.34; for (const s of list) { const b = g(s), k = (2 * [...a].filter((x) => b.has(x)).length) / (a.size + b.size); if (k > most) [top, most] = [s, k]; } return top; };
/** The command that changes this place, ready to be run as it is. */
export const command = (path, v, file = 'film.json') => { const s = v === undefined ? null : typeof v === 'string' ? v : one(v); return `npm run set -- ${file === 'film.json' ? '' : `${file} `}${path}${s === null ? '' : /["$`\\!]/.test(s) ? ` '${s.replace(/'/g, "'\\''")}'` : ` "${s}"`}`; };
