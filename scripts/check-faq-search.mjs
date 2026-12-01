// Self-check for the FAQ content and search (Node 24 strips the TypeScript types). Run: npm test
import assert from "node:assert/strict";
import { faq, faqReview, popularFaq } from "../src/content/faq.ts";
import { buildIndex, search } from "../src/lib/faq-search.ts";

const items = faq.flatMap((c) => c.items.map((i) => ({ ...i, category: c.title })));
const ids = new Set(items.map((i) => i.id));
assert.equal(ids.size, items.length, "question ids are unique");
for (const i of items) {
  assert.match(i.id, /^[a-z0-9-]+$/, `readable id: ${i.id}`);
  assert.ok(i.related.length >= 1 && i.related.length <= 3, `1–3 related: ${i.id}`);
  for (const r of i.related) assert.ok(ids.has(r) && r !== i.id, `related exists: ${i.id} → ${r}`);
}
assert.ok(popularFaq.length >= 4 && popularFaq.length <= 6 && popularFaq.every((p) => ids.has(p.id) && p.label), "4–6 popular questions that exist");

const plain = (blocks) => blocks.map((b) => (typeof b === "string" ? b : b.list ? b.list.join(" ") : b.heading ?? "")).join(" ");
const index = buildIndex(items.map((i) => ({ id: i.id, question: i.q, text: plain(i.a), category: i.category, keywords: i.keywords })));
const top = (q) => search(index, q)[0]?.id;
const has = (q, id) => search(index, q).some((h) => h.id === id);

assert.equal(top("opening hours"), "glaecier-opening-hours");
assert.equal(top("opning hours"), "glaecier-opening-hours", "one typo");
assert.equal(top("parking"), "parking");
assert.ok(has("refund", "open-gus-cancellation"), "answer text is searched");
assert.ok(has("wristbnd", "lost-wristband"), "typo in a longer word");
assert.ok(has("bracelet", "using-your-wristband"), "keywords are searched");
assert.ok(has("brcaelet", "using-your-wristband"), "swapped letters");
assert.ok(has("wristb", "lost-wristband"), "unfinished word");
assert.ok(has("open gus", "what-is-open-gus"), "category and question");
assert.ok(has("how do I cancel my membership", "cancel-membership"), "stop words are ignored");
assert.equal(search(index, "xyzzy").length, 0, "no false hits");
assert.equal(search(index, "").length, 0, "empty query");
assert.ok(search(index, "wristband").every((h) => h.words.size > 0), "hits say which words matched");
// Content rules (client, 2026-12-02): no fixed Open Gus schedule (the live calendar shows it), the opening hours only from
// the API, membership prices with their effective dates, and every review note pointing at a real question.
const text = JSON.stringify(faq);
assert.ok(!/6:30s*–s*8:00|8:30s*–s*10:00|Tuesday evenings?/i.test(text), "no fixed Open Gus times");
const hoursAnswer = items.find((i) => i.id === "glaecier-opening-hours");
assert.ok(hoursAnswer.a.some((b) => b.hours) && !/d{1,2}(:d{2})?s*(AM|PM)/.test(JSON.stringify(hoursAnswer.a)), "opening hours only from the API");
const price = JSON.stringify(items.find((i) => i.id === "membership-price").a);
assert.ok(price.includes("Current prices") && price.includes("From 1 January 2027"), "membership prices with effective dates");
for (const id of Object.keys(faqReview)) assert.ok(ids.has(id), `review note for a real question: ${id}`);
console.log(`faq search OK (${items.length} questions, ${Object.keys(faqReview).length} with review notes)`);
