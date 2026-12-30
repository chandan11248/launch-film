// answers.txt: the nine answers a story needs before it can become a film. Returns what is wrong with them, in plain words.
const LABEL = /^\W*(the |a )?(page|many|turn|question|name|this is|what it does|proof|three screens|promise)\b[^:.?]{0,24}:\W*/i, count = (s) => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu) ?? []).length;
const LIMIT = { 4: [8, 'at most six words, so that it hits: "Who is going to tell you?"'], 6: [17, 'at most fourteen words, one sentence a neighbour understands'], 9: [6, 'three to five words: "Links that still work."'] };
export const NINE = `1. The page: what do people hold in their hands when the trouble starts?
2. Many: how does it spread, how do hundreds of them come about?
3. The turn: what goes wrong with time, without anyone noticing?
4. The question: what should the viewer ask now? At most six words, with a question mark.
5. The name: how is it written, how is it spoken, and where do people find it?
6. What it does: one sentence a neighbour understands, at most fourteen words.
7. The proof: which command or page shows that it really works, and which words there?
8. Three screens: three things one can do with it, each beginning with a verb.
9. The promise: three to five words that answer number 3.`.split('\n');
export const answers = (text) => NINE.flatMap((ask, i) => {
  const n = i + 1, a = (new RegExp(`^\\W*${n}[.):]\\s*(.*)$`, 'm').exec(text)?.[1] ?? '').replace(LABEL, '').trim(), w = count(a), [most, how] = LIMIT[n] ?? [60, 'shorter; one or two sentences'];
  return w < (n === 5 ? 1 : 2) ? [`Answer ${n} is missing. ${ask.slice(3)}`] : w > most ? [`Answer ${n} has ${w} words. It must be shorter: ${how}`] : n === 4 && !/\?\W*$/.test(a) ? ['Answer 4 must be a question and end with a question mark'] : [];
});
