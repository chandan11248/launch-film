// A photograph of a public web page, as a visitor sees it: the page on which something was announced is a real thing, too.
import { headless } from './browser.mjs';
import { AGENT } from './web.mjs';

const WALL = /just a moment|verify (that )?you are|are you a (human|robot)|access denied|attention required|enable javascript|unusual traffic|captcha|page not found|\b404\b|sign in to continue/i;
/** What lies over a page: questions about cookies, newsletters, chat bubbles. It is taken away, nothing is agreed to. */
const clear = () => {
  const talk = /cookie|consent|privacy|gdpr|newsletter|subscribe|sign up|notification|adblock|your region|choose your country|donat|dismiss/i;
  const all = (root) => [...root.querySelectorAll('*')].flatMap((e) => (e.shadowRoot ? [e, ...all(e.shadowRoot)] : [e])); // many banners hide in a shadow root
  for (const e of all(document.body)) {
    const s = getComputedStyle(e);
    if (!['fixed', 'sticky'].includes(s.position) && !(e.tagName === 'DIALOG' && e.open)) continue;
    const r = e.getBoundingClientRect(), words = (e.innerText ?? '').slice(0, 1500), bar = r.top <= 4 && r.height < 130;
    if (!bar && (talk.test(words) || r.height * r.width > innerWidth * innerHeight * 0.5 || r.bottom > innerHeight - 30)) e.remove();
  }
  for (const e of document.querySelectorAll('iframe[id*="consent"],iframe[title*="onsent"],[id*="onetrust"],[id*="cookie"],[class*="cookie-banner"],[class*="CookieBanner"],[aria-label*="ookie"],[id*="CybotCookiebot"]')) e.remove();
  for (const e of [document.documentElement, document.body]) { e.style.setProperty('overflow', 'visible', 'important'); e.style.setProperty('filter', 'none'); }
};
/** The headline comes into the upper part of the picture. */
const up = () => { const h = [...document.querySelectorAll('h1')].find((e) => e.checkVisibility({ checkOpacity: true }) && e.innerText.trim().length > 3), y = h?.getBoundingClientRect().top ?? 0; if (y > innerHeight * 0.42) scrollTo({ top: y - innerHeight * 0.2, behavior: 'instant' }); };
/** Every word one can read in the picture and where it stands, as shares of width and height, and the headline. */
const words = () => {
  const out = [], W = innerWidth, H = innerHeight, walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), range = document.createRange(); let head = null, most = 0;
  for (let n = walk.nextNode(); n && out.length < 500; n = walk.nextNode()) {
    const e = n.parentElement; if (!e || !n.data.trim() || !e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue; const size = parseFloat(getComputedStyle(e).fontSize);
    for (const m of n.data.matchAll(/\S+/g)) { range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length); const r = range.getBoundingClientRect(); if (r.width < 2 || r.top < 0 || r.bottom > H || r.left < 0 || r.right > W) continue;
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!top || !(top === e || e.contains(top) || top.contains(e))) continue; out.push({ w: m[0], x: +(r.left / W).toFixed(4), y: +(r.top / H).toFixed(4), b: +(r.width / W).toFixed(4), h: +(r.height / H).toFixed(4), s: Math.round(size) }); }
    const h = e.closest('h1,h2,[role=heading]'), text = h?.innerText.replace(/\s+/g, ' ').trim(); if (text && text.length > 3 && text.length < 160 && size * (h.tagName === 'H1' ? 1.5 : 1) > most && h.getBoundingClientRect().top < H * 0.8 && h.getBoundingClientRect().bottom > 0) { most = size * (h.tagName === 'H1' ? 1.5 : 1); head = text; }
  }
  return { words: out, head };
};
/** Takes pictures of several pages, one after the other: [{ url, file }] -> [{ url, file, title, head, words } or { url, wrong }] */
export const photograph = async (list, tell = () => {}) => {
  if (!list.length) return [];
  const b = await headless(), out = [];
  try {
    const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2.5, locale: 'en-US', colorScheme: 'light', userAgent: `Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/${b.version()} Safari/537.36 ${AGENT}` });
    const one = async ({ url, file }) => {
      tell(url);
      const p = await c.newPage();
      try {
        const r = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
        await p.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
        await p.evaluate(clear); await p.evaluate(up); await p.waitForTimeout(600); await p.evaluate(clear);
        const title = (await p.title()).trim(), seen = await p.evaluate(words), text = seen.words.map((x) => x.w).join(' ');
        const wrong = !r || r.status() >= 400 ? `it answers ${r?.status() ?? 'nothing'}` : WALL.test(`${title} ${text.slice(0, 260)}`) || seen.words.length < 6 ? 'it does not show itself to programs' : null;
        if (wrong) return { url, wrong };
        await p.screenshot({ path: file, type: 'jpeg', quality: 92, animations: 'disabled' }); return { url, file, title, ...seen };
      } catch (e) {
        return { url, wrong: /timeout/i.test(e.message) ? 'it did not open in time' : 'it cannot be opened' };
      } finally {
        await p.close().catch(() => {});
      }
    };
    for (let i = 0; i < list.length; i += 3) out.push(...(await Promise.all(list.slice(i, i + 3).map(one)))); // three at a time
  } finally {
    await b.close().catch(() => {});
  }
  return out;
};
