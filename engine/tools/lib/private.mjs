// Things that must never be seen in a film that goes out: keys, e-mail addresses, the name of someone's home folder.
const RULES = [
  [/\b(?:sk|pk|rk)-[A-Za-z0-9_-]{16,}|\bgh[pousr]_[A-Za-z0-9]{20,}|\bgithub_pat_\w{20,}|\bAKIA[0-9A-Z]{16}\b|\bxox[abpr]-[\w-]{10,}|\bAIza[\w-]{30,}|\beyJ[\w-]{10,}\.[\w-]{10,}|\bhf_[A-Za-z0-9]{20,}/g, 'a secret key'],
  [/\b(?:api[_-]?key|secret|token|password|passwd)\b\s*[=:]\s*["']?[^\s"']{6,}/gi, 'a password or key'],
  [/[\w.+-]+@[\w-]+\.[a-z]{2,}\b/gi, 'an e-mail address'],
  [/(?:\/Users\/|\/home\/|C:\\Users\\)(?!(?:you|user|me|demo|shared)\b)[\w.-]+/g, 'the name of a home folder'],
];
/** What a text gives away: [{ what, found }]. `allow`: texts that are fine. */
export const leaks = (text, allow = []) => { const seen = new Set(), out = []; for (const [re, what] of RULES) for (const m of text.matchAll(re)) { if (seen.has(m[0]) || allow.some((a) => a && m[0].includes(a))) continue; seen.add(m[0]); out.push({ what, found: what.includes('key') ? `${m[0].slice(0, 6)}...` : m[0] }); } return out; };
