// What stands on a photographed page (npm run things), as one reads it.
/** Words with their places, put together: what has one size and stands side by side or right below each other belongs together. */
export const rows = (words) => {
  const out = [];
  for (const w of words) {
    const l = out.at(-1), like = l && Math.abs(l.s - w.s) < 0.6, beside = like && Math.abs(l.y - w.y) < 0.012 && w.x > l.x - 0.01 && w.x - l.x < 0.025, below = like && w.y - l.y > 0.012 && w.y - l.y < w.h * 1.9 && w.x < l.x;
    if (beside || below) { l.text += ` ${w.w}`; l.x = w.x + w.b; l.y = w.y; } else out.push({ text: w.w, s: w.s, x: w.x + w.b, y: w.y });
  }
  return out.map(({ text, s }) => ({ text, s }));
};
