// Client-side FAQ search: instant, typo-tolerant, nothing leaves the browser. No path aliases, so
// scripts/check-faq-search.mjs can import this file directly with Node.

export type SearchDoc = { id: string; question: string; text: string; category: string; keywords: string[] };
export type SearchHit = { id: string; score: number; words: Set<string>; share?: number };

/** Lower case, no accents (æ/ø/å stay), split into words. */
export const words = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^a-z0-9æøå]+/)
    .filter(Boolean);

export const stop = new Set("a an and are at be can do does for from how i if in is it me my of on or the to what when where which who why with you your".split(" "));

/** Damerau-Levenshtein distance (optimal string alignment): one swap of neighbouring letters counts as one edit. */
export function distance(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** How well a typed term matches an indexed word: 1 exact or prefix, 0.6 with a small typo, 0 not at all. */
function match(term: string, word: string) {
  if (word === term || (term.length >= 2 && word.startsWith(term))) return 1;
  const allowed = term.length >= 7 ? 2 : term.length >= 4 ? 1 : 0;
  if (!allowed) return 0;
  // Compare with the whole word and with its beginning, so a typo in an unfinished word still matches.
  return Math.min(distance(term, word), distance(term, word.slice(0, term.length))) <= allowed ? 0.6 : 0;
}

/** Builds the index once: each word with the weight of the most important field it appears in. */
export function buildIndex(docs: SearchDoc[]) {
  return docs.map((doc) => {
    const weights = new Map<string, number>();
    const add = (text: string, weight: number) => {
      for (const w of words(text)) weights.set(w, Math.max(weights.get(w) ?? 0, weight));
    };
    add(doc.text, 1);
    add(doc.category, 2);
    add(doc.keywords.join(" "), 3);
    add(doc.question, 4);
    return { id: doc.id, weights };
  });
}

/**
 * Every meaningful term must match somewhere in a question (AND); best matches first. With `partial` (the concierge,
 * whose questions are conversational) a question needs only that share of the terms, and `share` says how many did.
 */
export function search(index: ReturnType<typeof buildIndex>, query: string, partial?: number): SearchHit[] {
  const all = words(query);
  const terms = all.filter((t) => !stop.has(t));
  const use = terms.length ? terms : all;
  if (!use.length) return [];
  const hits: SearchHit[] = [];
  for (const doc of index) {
    let score = 0;
    const found = new Set<string>();
    let matched = 0;
    for (const term of use) {
      let best = 0;
      for (const [word, weight] of doc.weights) {
        const m = match(term, word);
        if (m) {
          found.add(word);
          best = Math.max(best, m * weight);
        }
      }
      if (!best && !partial) break;
      if (best) matched++;
      score += best;
    }
    if (matched === use.length || (partial && matched && matched >= partial * use.length)) hits.push({ id: doc.id, score, words: found, share: matched / use.length });
  }
  return hits.sort((a, b) => b.score - a.score);
}
