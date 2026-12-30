// Reads the JSON files that a person or an AI has written, and says in plain words what is wrong with them, and in which line.
import { readFileSync } from 'node:fs';

/** The first mistake in a JSON text, or null: { at, what }. */
const mistake = (s) => {
  let i = 0, text = false; // text: did a text end just now?
  const stop = (what, at = i) => { throw { what, at }; };
  const skip = () => { while (' \t\r\n'.includes(s[i] ?? '-')) { i++; text = false; } if (/^(\/\/|\/\*|#)/.test(s.slice(i, i + 2))) stop('JSON has no comments; take this one out'); if (s.startsWith('```', i)) stop('only the JSON itself belongs into the file, without ``` marks'); if (s.startsWith('...', i)) stop('write everything out; ... is not allowed'); };
  const string = () => { const a = i++; for (; s[i] !== '"'; i++) { if (i >= s.length || s[i] === '\n') stop('the quotation mark at the end of a text is missing in this line', a); if (s[i] === '\\') i++; } i++; text = true; };
  const value = () => {
    skip(); const c = s[i]; if (c === '"') return string(); if (c === '{') return list('}'); if (c === '[') return list(']');
    const m = /^(-?\d+(\.\d+)?([eE][+-]?\d+)?|true|false|null)/.exec(s.slice(i, i + 40)); if (m) { i += m[0].length; return; }
    stop(i >= s.length ? 'the file ends too early' : c === "'" || c === '“' ? 'only straight double quotation marks (") are allowed' : '}],:'.includes(c) ? 'a value is missing before this' : 'a text must stand in quotation marks');
  };
  const list = (end) => {
    const open = i++; skip();
    for (let n = 0; s[i] !== end; n++) {
      if (i >= s.length) stop(`this ${s[open]} is never closed; a ${end} is missing`, open);
      if (n) { const inside = text && /\w/.test(s[i]); if (s[i] !== ',') stop(inside ? 'a quotation mark inside a text must be written \\" (with a backslash)' : '}]'.includes(s[i]) ? `here should be a ${end}, not a ${s[i]}` : 'a comma is missing before this'); const comma = i++; skip(); if (s[i] === end) stop('this comma is too many: nothing follows it', comma); }
      if (end === '}') { if (s[i] !== '"') stop('the name of a field must stand here, in straight double quotation marks (")'); string(); skip(); if (s[i] !== ':') stop('a colon is missing after the name of the field'); i++; }
      value(); skip();
    }
    i++; text = false;
  };
  try { value(); skip(); return i < s.length ? { at: i, what: 'the file should have ended before this' } : null; } catch (e) { if (e.what) return e; throw e; }
};

/** Returns { value } or { wrong }: what is wrong, with the lines around it. */
export const readJson = (file) => {
  const s = readFileSync(file, 'utf8').replace(/^\uFEFF/, ''); try { return { value: JSON.parse(s) }; } catch (e) {
    const m = mistake(s) ?? { at: 0, what: e.message }, L = s.split('\n'), n = s.slice(0, m.at).split('\n').length, near = [n - 1, n, n + 1].filter((k) => L[k - 1] !== undefined).map((k) => `  ${k === n ? '>' : ' '} ${String(k).padStart(3)} | ${L[k - 1].slice(0, 150)}`);
    return { wrong: `${file} is not valid JSON. Line ${n}: ${m.what}\n${near.join('\n')}` };
  }
};
