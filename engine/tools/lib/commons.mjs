// Wikipedia, Wikidata and Wikimedia Commons: what a thing really looks like, and who has to be thanked for the picture.
// They need no key. When they are busy they say so, and "busy" must never be mistaken for "there is nothing".
import { get, plain } from './web.mjs';

const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
export class Busy extends Error {}

/** One question. It is patient: several tries, with longer and longer pauses. */
export const ask = async (url, tries = 6) => {
  let told = 0; // the seconds they ask us to wait
  for (let i = 0; i < tries; i++) {
    if (i) await wait(told ? told * 1000 + 300 : Math.min(9000, 1200 * 2 ** (i - 1)));
    told = 0;
    let r;
    try {
      r = await get(url);
    } catch (e) {
      if (i < 2) continue;
      throw new Error(`Wikimedia cannot be reached (${e.cause?.code ?? e.message})`);
    }
    if (r.status === 404) return null;
    if (r.status === 429 || r.status >= 500) { told = Math.min(20, +(r.headers.get('retry-after') ?? 0) || 0); continue; }
    const j = await r.json().catch(() => null);
    if (!j || /busy|ratelimit|maxlag|readonly/i.test(j.error?.code ?? '')) continue;
    if (j.error) throw new Error(`Wikimedia did not understand the question: ${j.error.info ?? j.error.code}`);
    return j;
  }
  throw new Busy('Wikimedia is busy at this moment');
};
const api = (host, params) => ask(`https://${host}/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params })}`);
const WIKI = 'en.wikipedia.org', COMMONS = 'commons.wikimedia.org';

/** The Wikipedia article about something: by its address, by its exact name, or by looking for it. */
export const article = async (name) => {
  const link = /^https?:\/\/en\.(?:m\.)?wikipedia\.org\/wiki\/([^#?]+)/.exec(name)?.[1];
  const open = async (titles) => {
    const p = (await api(WIKI, { titles, redirects: '1', prop: 'pageprops' }))?.query?.pages?.[0];
    return p && !p.missing && !p.invalid && !('disambiguation' in (p.pageprops ?? {})) ? { title: p.title, id: p.pageprops?.wikibase_item } : null;
  };
  const found = await open(link ? decodeURIComponent(link).replace(/_/g, ' ') : name);
  if (found || link) return found;
  const hits = (await api(WIKI, { list: 'search', srsearch: name, srlimit: '3' }))?.query?.search ?? [];
  for (const h of hits) {
    const p = await open(h.title);
    if (p) return p;
  }
  return null;
};

/** What Wikidata knows about it: the files of its symbol, its picture, its website, and whether it is a person. */
export const known = async (id) => {
  if (!id) return {};
  const e = (await ask(`https://www.wikidata.org/w/api.php?${new URLSearchParams({ action: 'wbgetentities', ids: id, props: 'claims|descriptions', languages: 'en', format: 'json' })}`))?.entities?.[id];
  const best = (k) => {
    const all = (e?.claims?.[k] ?? []).filter((c) => c.rank !== 'deprecated' && c.mainsnak?.datavalue), first = all.filter((c) => c.rank === 'preferred');
    return (first.length ? first : all).map((c) => c.mainsnak.datavalue.value.id ?? c.mainsnak.datavalue.value);
  };
  const logos = best('P154');
  return { what: e?.descriptions?.en?.value, logos, signs: [...best('P8972'), ...(logos.length ? best('P2910') : [])], image: best('P18')[0], site: best('P856')[0], category: best('P373')[0], person: best('P31').includes('Q5'), /** who makes it */ maker: [best('P178'), best('P176'), best('P127'), best('P749')].find((x) => x.length)?.[0] };
};

/** The pictures of an article in the order in which they stand there, with what is written below them. */
export const pictures = async (title) => {
  const items = (await ask(`https://${WIKI}/api/rest_v1/page/media-list/${encodeURIComponent(title.replace(/ /g, '_'))}`))?.items ?? [];
  return items.filter((x) => x.type === 'image' && x.showInGallery !== false && x.title).map((x) => ({ title: x.title.replace(/_/g, ' '), below: plain((x.caption?.text ?? '').replace(/\.mw-parser-output[^}]*}/g, '')).replace(/\s+/g, ' ').slice(0, 200) }));
};

const OPEN = /^(public domain|pd\b|cc0|cc[ -]by[ -]\d|cc[ -]by$|no restrictions|attribution\b|kogl type 1|ogl\b)/i, ALIKE = /^cc[ -]by[ -]sa/i;
/** One file in our own words. `free`: 2 everything is allowed or only a name is asked for, 1 the same licence is asked for in return, 0 not free. */
const file = (p) => {
  const i = p.imageinfo?.[0];
  if (!i) return null;
  const m = i.extmetadata ?? {}, text = (k, n = 160) => plain(plain(m[k]?.value ?? '')).replace(/\s+/g, ' ').trim().slice(0, n), /* twice: some descriptions hold their links as written text */ licence = text('LicenseShortName', 60), limits = text('Restrictions', 90), when = text('DateTimeOriginal', 60) || text('DateTime', 60);
  return {
    title: p.title.replace(/^File:/, ''), mime: i.mime, w: i.width, h: i.height, url: i.url, small: i.thumburl ?? i.url, page: i.descriptionurl, licence, licenceUrl: m.LicenseUrl?.value ?? '',
    free: OPEN.test(licence) ? 2 : ALIKE.test(licence) ? 1 : 0, common: i.descriptionurl?.includes(COMMONS) ?? false, by: text('Artist', 70).replace(/^(unknown author)+$/i, 'unknown') || 'unknown', what: text('ImageDescription', 200).replace(/^\P{L}+$/u, ''),
    year: +(/\b(1[5-9]\d\d|20\d\d)\b/.exec(when)?.[1] ?? 0) || null, living: limits.includes('personality'), invented: /\bai\b/.test(limits), trademark: limits.includes('trademark'),
  };
};
const INFO = { prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '2200' };
/** Everything about up to 50 files, in the order asked for. `width`: of the smaller copy that is offered with each of them. */
export const files = async (titles, width = 2200) => {
  const names = [...new Set(titles.map((t) => `File:${t.replace(/^File:/, '').replace(/_/g, ' ')}`))].slice(0, 50);
  if (!names.length) return [];
  const j = await api(WIKI, { ...INFO, iiurlwidth: `${width}`, titles: names.join('|') }), renamed = new Map((j?.query?.normalized ?? []).map((x) => [x.from, x.to])), by = new Map((j?.query?.pages ?? []).map((p) => [p.title, p]));
  return names.flatMap((n) => {
    const p = by.get(renamed.get(n) ?? n), f = p && file(p);
    return f ? [f] : [];
  });
};
/** The files of a category of Commons: what belongs to the thing itself, and not only to its name. */
export const category = async (name) => {
  const j = await api(COMMONS, { ...INFO, generator: 'categorymembers', gcmtitle: `Category:${name}`, gcmtype: 'file', gcmlimit: '50' });
  return (j?.query?.pages ?? []).flatMap((p) => file(p) ?? []);
};
/** Free pictures for some words, from the whole of Commons. */
export const search = async (words) => {
  const j = await api(COMMONS, { ...INFO, generator: 'search', gsrsearch: `${words} filetype:bitmap`, gsrnamespace: '6', gsrlimit: '40' });
  return (j?.query?.pages ?? []).sort((a, b) => a.index - b.index).flatMap((p) => file(p) ?? []);
};

const JUNK = /\b(icon|commons-logo|wiki(pedia|data|quote|source|news|versity|voyage|media|books|species|tionary)?[- ](logo|letter)|wiktionary|ooj|ambox|question[_ ]?book|edit-|padlock|protection|loudspeaker|speaker|portal|disambig|folder|nuvola|crystal|gnome|symbol[_ ]|increase|decrease|steady|red pog|blank|signature|autograph|location map|locator|relief map|coat of arms|barnstar|stub|qr[_ ]code)/i;
/** Do its name and its description say what one sees? "1.21 python.png" does not. */
const telling = (f) => new Set(`${f.title.replace(/^File:|\.\w{3,4}$/g, '')} ${f.what ?? ''}`.toLowerCase().match(/[a-zà-ÿ]{3,}/g)).size > 1;
/** Can this picture stand in a film: a real picture, free, large enough, and not too long or too narrow? */
export const usable = (f) => f.free > 0 && telling(f) && (!f.invented || /screenshot/i.test(`${f.title} ${f.what}`)) && /^image\/(jpeg|png|webp|tiff)$/.test(f.mime) && Math.max(f.w, f.h) >= 800 && Math.min(f.w, f.h) >= 480 && f.w / f.h > 0.45 && f.w / f.h < 2.9 && !JUNK.test(f.title);
/** Loads a file from Wikimedia, patiently. */
export const load = async (url) => {
  for (let i = 0; i < 6; i++) {
    if (i) await wait(Math.min(12000, 1500 * 2 ** (i - 1)));
    try {
      const r = await get(url);
      if (r.ok) return Buffer.from(await r.arrayBuffer());
      if (r.status !== 429 && r.status < 500) return null;
    } catch {
      /* once more */
    }
  }
  throw new Busy('Wikimedia is busy at this moment');
};
/** The line that thanks somebody for a picture. */
export const thanks = (f) => `"${f.title.replace(/\.\w+$/, '')}" by ${f.by}, ${f.licence}${/^cc by/i.test(f.licence) && f.licenceUrl ? ` (${f.licenceUrl})` : ''}, ${f.page}`;
