// The concierge's knowledge layer and answer engine. Deterministic: it only ever shows approved content – the short
// answers in src/content/faq.ts (faqSummary, written from the FAQ answers, the single knowledge base), the first-time
// visitor answers in src/content/visitor.ts (from the site's own copy), the live
// opening-hours API and the live booking calendar – and never writes an answer of its own. The widget renders the
// reply; scripts/check-concierge.mjs runs the customer questions. No path aliases, so Node can import this file directly.

import { faq, faqReview, faqSummary, faqVerified } from "../content/faq.ts";
import { visitor } from "../content/visitor.ts";
import { buildIndex, search, stop, words } from "./faq-search.ts";

// ---------------------------------------------------------------------------------------------------------------------
// Knowledge layer

export type Status = "confirmed" | "unconfirmed" | "conflict";
export type KnowledgeEntry = {
  id: string;
  /** "faq": an answer in src/content/faq.ts; "live": read from a Glaecier system when asked. */
  source: "faq" | "live";
  /** Path on this site (FAQ deep link), or the live system's address. */
  url: string;
  category: string;
  title: string;
  /** When the content was last checked against the official source. */
  lastVerified: string;
  /** confirmed, unconfirmed (open points in faqReview) or conflict (contradicts another approved answer). */
  status: Status;
  /** Single facts in the answer confirmed against an official source (faqVerified) – they don't confirm the rest. */
  verified?: { fact: string; source: string; checked: string }[];
  /** From when the content applies, if it changes on a known date. */
  effective?: string;
};

// The official FAQ was copied 2026-12-01 (src/content/faq.ts header).
const faqCopied = "2026-12-01";
/** Reception hours differ between these answers (faqReview): the concierge never states either. */
const conflicts = new Set(["lost-and-found", "meet-staff", "lost-wristband"]);
/** Answers that change on a known date. */
const effective: Record<string, string> = { "membership-price": "2027-01-01 (new prices; today's prices apply until then – to be confirmed)" };

export const knowledge: KnowledgeEntry[] = [
  ...faq.flatMap((c) =>
    c.items.map((i): KnowledgeEntry => ({
      id: i.id,
      source: "faq",
      url: `/faq/#${i.id}`,
      category: c.id,
      title: i.q,
      lastVerified: faqVerified[i.id]?.[0]?.checked ?? faqCopied,
      status: conflicts.has(i.id) ? "conflict" : faqReview[i.id] ? "unconfirmed" : "confirmed",
      verified: faqVerified[i.id],
      effective: effective[i.id],
    })),
  ),
  // Live sources: never copied, always read at the moment of asking.
  { id: "live:open-hours", source: "live", url: "https://api.glaecier.com/open_hours", category: "visiting", title: "Member opening hours", lastVerified: "live", status: "confirmed" },
  { id: "live:calendar", source: "live", url: "https://book.glaecier.com/", category: "open-gus", title: "Open Gus sessions and seats", lastVerified: "live", status: "confirmed" },
];
export const knowledgeById = new Map(knowledge.map((k) => [k.id, k]));

// ---------------------------------------------------------------------------------------------------------------------
// Replies

/** Every action the concierge can offer – an allowlist: the widget maps each to an official link (src/content/links.ts). */
export const actionIds = ["book", "membership", "lobby", "havnegade", "login", "baf", "directions", "gift", "contact"] as const;
export type ActionId = (typeof actionIds)[number];
export type Topic = "billing" | "fee249" | "refund" | "cancel" | "login" | "booking" | "human";
export type MenuId = "open-gus" | "membership" | "member" | "visit";

export type Reply = {
  kind: "faq" | "hours" | "availability" | "login" | "escalate" | "menu" | "greeting" | "thanks" | "clarify" | "fallback";
  /** escalate: what needs a person. menu: which quick action. */
  topic?: Topic | MenuId;
  /** The short answer shown (a faqSummary key, or a "site:" key from visitor.ts), with a link to read more. */
  answer?: string;
  /** Follow-up questions offered as buttons: faqSummary keys or "live:open-hours". */
  suggest: string[];
  actions: ActionId[];
  /** For developers: the weakest approval status of the FAQ answers behind the reply (never shown as such). */
  status: Status;
  /** The short answer says it can't confirm something: Contact is offered. */
  open: boolean;
  /** hours/availability: 0 = Monday … 6 = Sunday; undefined = the whole week. */
  day?: number;
  /** false: no approved answer matched well – the only case where an AI backend may be asked. */
  confident: boolean;
};

const items = faq.flatMap((c) => c.items.map((i) => ({ ...i, category: c.id })));
const byId = new Map(items.map((i) => [i.id, i]));
const plain = (blocks: (typeof items)[number]["a"]) =>
  blocks
    .map((b) => (typeof b === "string" ? b : "list" in b ? b.list.join(" ") : "heading" in b ? b.heading : ""))
    .join(" ")
    .replace(/\*\*|\*/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const index = buildIndex(items.map((i) => ({ id: i.id, question: i.q, text: plain(i.a), category: i.category, keywords: i.keywords })));

/** The FAQ answer behind a short answer (a summary can cover part of another answer). */
export const faqIdOf = (key: string) => faqSummary[key]?.source ?? key;
/** Today's date in Copenhagen, YYYY-MM-DD. */
const copenhagenDate = (now: Date) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Copenhagen" }).format(now);
/** The approved short answer for a key on a given day (some change on a known date, such as the 2027 prices). */
export const summaryOf = (key: string, now = new Date()) => {
  if (visitor[key]) return visitor[key].text;
  const s = faqSummary[key];
  return s?.from && copenhagenDate(now) >= s.from.date ? s.from.text : s?.text;
};

/** Actions that belong with an answer: its own FAQ action plus the obvious next step for its topic. */
function actionsFor(id: string): ActionId[] {
  const i = byId.get(id);
  if (!i) return [];
  const out: ActionId[] = [];
  if (i.action && i.action !== "contact") out.push(i.action);
  if (i.category === "membership" && id !== "havnegade") out.push("membership");
  if (i.category === "bring-a-friend" || id === "bring-a-friend-member") out.push("baf");
  if (i.category === "open-gus" && id !== "open-gus-cancellation" && !out.includes("book")) out.push("book");
  if (id === "parking" || id === "glaecier-opening-hours") out.push("directions");
  if (i.action === "contact") out.push("contact");
  return out;
}

const worst = (ids: (string | undefined)[]): Status => {
  const s = ids.map((id) => (id ? knowledgeById.get(id)?.status : undefined));
  return s.includes("conflict") ? "conflict" : s.includes("unconfirmed") ? "unconfirmed" : "confirmed";
};
const base = (kind: Reply["kind"], extra: Partial<Reply> = {}): Reply => ({ kind, suggest: [], actions: [], status: "confirmed", open: false, confident: true, ...extra });

/** A reply with one short answer; when it can't confirm something, Contact is offered. */
function faqReply(key: string, extra: Partial<Reply> = {}): Reply {
  const id = faqIdOf(key);
  const open = !!faqSummary[key]?.open;
  // Contact when the answer can't confirm something, or when emailing the team is the answer itself.
  const contact = open || !!summaryOf(key)?.includes("community@");
  const actions = [...new Set([...(extra.actions ?? actionsFor(id)), ...(contact ? (["contact"] as const) : [])])];
  const suggest = (extra.suggest ?? byId.get(id)?.related ?? []).filter((s) => s !== key).slice(0, 3);
  return base("faq", { answer: key, ...extra, suggest, actions, status: worst([id]), open });
}

/** A first-time visitor answer (visitor.ts); Contact when it can't confirm something. */
function siteReply(key: string): Reply {
  const v = visitor[key];
  return base("faq", { answer: key, suggest: v.suggest, actions: [...v.actions, ...(v.open ? (["contact"] as const) : [])], open: !!v.open });
}
/** Where a first-time visitor answer continues on the site, if anywhere. */
export const moreOf = (key: string) => visitor[key]?.more;

const hoursReply = (extra: Partial<Reply> = {}) => base("hours", { suggest: ["try-without-membership", "visits-per-month"], actions: ["book", "directions"], ...extra }); // hours come live from the API
const calendarReply = (day?: number) => base("availability", { day, suggest: ["what-is-open-gus", "swimwear"], actions: ["book"] });

// Quick actions at the start of a conversation.
export function menu(id: MenuId): Reply {
  if (id === "open-gus") return faqReply("what-is-open-gus", { kind: "menu", topic: id, suggest: ["try-without-membership", "swimwear", "open-gus-cancellation"], actions: ["book"] });
  if (id === "membership")
    return faqReply("membership-price", { kind: "menu", topic: id, suggest: ["how-membership-works", "membership-students", "havnegade"], actions: ["lobby", "membership", "havnegade"] });
  if (id === "member") return base("menu", { topic: id, suggest: ["live:open-hours", "members-gus", "lost-wristband", "monthly-charge"], actions: ["login", "baf", "contact"] });
  return hoursReply({ topic: id, suggest: ["site:first-visit", "site:bring", "site:directions", "try-without-membership"], actions: ["directions", "book"] });
}

/** Button labels for keys that aren't FAQ questions. */
const labels: Record<string, string> = { "live:open-hours": "What are the opening hours?", "membership-students": "Is there a student price?" };
/** The question text for a suggestion button or source link. */
export const questionOf = (key: string) => labels[key] ?? visitor[key]?.q ?? byId.get(key)?.q ?? key;

/** The reply for a tapped suggestion. */
export const forFaq = (key: string): Reply => (key === "live:open-hours" ? hoursReply() : visitor[key] ? siteReply(key) : faqReply(key));

// Words mapped to the FAQ's vocabulary: Danish (the FAQ is English only), and everyday English the FAQ doesn't use.
const synonyms: Record<string, string> = {
  medlemskab: "membership",
  medlem: "member",
  medlemmer: "members",
  pris: "price",
  priser: "price",
  koster: "cost",
  armbånd: "wristband",
  armbåndet: "wristband",
  åbningstider: "opening hours",
  ven: "friend",
  venner: "friends",
  parkere: "park",
  parkering: "parking",
  badetøj: "swimwear",
  glemt: "forgot",
  mistet: "lost",
  billet: "ticket",
  billetter: "tickets",
  afmelde: "cancel",
  aflyse: "cancel",
  pause: "pause",
  regler: "rules",
  billeder: "pictures",
  personale: "staff",
  bracelet: "wristband",
  band: "wristband",
  armband: "wristband",
  girlfriend: "friend",
  boyfriend: "friend",
  partner: "friend",
  wife: "friend",
  husband: "friend",
  mate: "friend",
  buddy: "friend",
  colleague: "friend",
  guest: "friend",
  guests: "friends",
  sister: "friend",
  brother: "friend",
  mum: "friend",
  mom: "friend",
  dad: "friend",
  swimsuit: "swimwear",
  trunks: "swimwear",
  bikini: "swimwear",
  naked: "swimwear",
  nude: "swimwear",
  car: "parking",
  pics: "pictures",
  pictures: "photos",
  camera: "photos",
};
const filler = new Set(
  "glaecier glacier please hi hello hey tell know much get there any need want would like could should am was im its this that about have has we they our us so just also really much many some go going come as my me you your hvad hvor hvordan hvornår hvorfor kan jeg man et en der det på er og at til med om som har vi mit min mine din dit jer".split(
    " ",
  ),
);

const weekdays = [
  ["monday", "mandag"],
  ["tuesday", "tirsdag"],
  ["wednesday", "onsdag"],
  ["thursday", "torsdag"],
  ["friday", "fredag"],
  ["saturday", "lørdag"],
  ["sunday", "søndag"],
];
/** Monday-first index of today in Copenhagen. */
const copenhagenDay = (now: Date) => ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: "Europe/Copenhagen" }).format(now));

function dayIn(q: string, now: Date): number | undefined {
  if (/\b(today|tonight|i dag|i aften)\b/.test(q)) return copenhagenDay(now);
  if (/\b(tomorrow|tmrw|i morgen)\b/.test(q)) return (copenhagenDay(now) + 1) % 7;
  const d = weekdays.findIndex((names) => names.some((n) => new RegExp(`\\b${n}s?\\b`).test(q)));
  return d < 0 ? undefined : d;
}

// Personal matters the concierge can't see or settle: it says so and offers the Community team.
const personal: [Topic, RegExp, string[], ActionId[]][] = [
  [
    "login",
    /\b(can'?t|cannot|can not|unable|won'?t|not able|doesn'?t work|kan ikke)\b.{0,25}\b(log ?in|sign ?in|log ?on|logge ind|access (my|the) (account|app|profile))|password|adgangskode|locked out|forgot.{0,10}(login|account)/,
    [],
    ["login", "contact"],
  ],
  ["refund", /\b(refund\w*|money back|dispute|chargeback|refusion|pengene tilbage)\b/, [], ["contact"]],
  ["billing", /\b(charged?|charges|charging|overcharg\w*|invoice\w*|billed|billing|paid twice|double payment|trukket|opkræv\w*|betalt for meget)\b/, ["monthly-charge"], ["contact"]],
  ["booking", /\b(cancel\w*|afmeld\w*)\b.{0,12}\b(booking|ticket|session|open gus|reservation|billet)/, ["open-gus-cancellation"], ["contact"]],
  [
    "booking",
    /\b(my (booking|ticket|reservation|order)|booking (problem|issue|error|failed)|no (confirmation|ticket)|did ?n[o']t (get|receive)\b.{0,20}(confirmation|ticket|email)|change (my|the) booking|reschedul\w*|move my (booking|session)|min booking)\b/,
    [],
    ["contact"],
  ],
  ["cancel", /\b(cancel\w*|terminat\w*|end|quit|stop|leave|opsig\w*|udmeld\w*)\b.{0,30}\b(membership|medlemskab)/, ["cancel-membership"], ["contact"]],
  ["human", /\b(talk|speak|chat|write|contact|reach|tale)\b.{0,25}\b(human|person|someone|staff|team|real|menneske|personale|community)\b|\b(human|real person)\b/, [], ["contact"]],
];

// Phrasings whose meaning is clear but whose words the FAQ search would weigh wrongly.
const intents: [RegExp, string][] = [
  [
    /^(?!.*\b(gus|friend|bring|ven|student\w*)\b).*(\b(price|prices|cost|costs|how much|pris|priser|koster)\b.{0,30}\b(member\w*|medlem\w*)|\b(member\w*|medlem\w*)\b.{0,20}\b(price|prices|cost|costs|pris|priser|koster)\b)/,
    "membership-price",
  ],
  [/\b(lost|lose|losing|missing|mistet|tabt)\b.{0,25}\b(wristband|bracelet|band|armbånd\w*)|\b(wristband|bracelet|armbånd\w*)\b.{0,20}\b(lost|missing|gone|broken|stolen)\b/, "lost-wristband"],
  [/\b(forgot|forgotten|left|glemt)\b.{0,20}\b(wristband|bracelet|band|armbånd\w*)/, "without-wristband"],
  [
    /\b(left|forgot|forgotten|lost|glemt)\b.{0,25}\b(towel|bag|jacket|coat|clothes|keys?|phone|item|something|things|ring|necklace|earrings?|glasses|watch|håndklæde|taske)\b|lost (and|&) found|hittegods/,
    "lost-and-found",
  ],
  [/\b(reception|staff|staffed|employees?|personale|reception hours)\b/, "meet-staff"],
  [/\b(more than|over|after|exceed\w*|beyond|above)\b.{0,12}\b10\b|\b11th\b|\bextra visits?\b|\bvisit limit\b/, "visits-per-month"],
  [/\b(lend|borrow|share|låne)\b.{0,25}\b(wristband|bracelet|armbånd\w*)/, "lending-wristband"],
  [
    /\b\d{1,2}[- ]?(years?|yrs?|år)[- ]?old\b|\b(child|children|kids?|son|daughter|teen\w*|minors?|under 18|under-18|how old|age limit|minimum age|aldersgrænse|børn|barn|datter|søn)\b/,
    "bring-a-family-member",
  ],
  [
    /\b(without (being |having |becoming |joining |a )?(a )?member\w*|without joining|non-?members?|not a member|day ?pass\w*|drop[- ]?in|single (visit|entry)|uden (at være )?medlem\w*)\b/,
    "try-without-membership",
  ],
  [/\b(students?|studerende|studie)\b/, "membership-students"],
  [/\b(bring|take|tage)\b.{0,30}\bmembers?'? ?gus\b/, "site:guest-gus"],
  // Bringing a person – not a towel, a bottle or a dog (those are visitor questions below).
  [
    /\b(can|may|kan)\b.{0,12}\b(bring|tage)\b.{0,15}\b(friends?|guests?|someone|somebody|anyone|a person|people|partner|girlfriend|boyfriend|wife|husband|mate|buddy|colleague|sister|brother|mum|mom|dad|plus one|ven\w*|nogen)\b(?!.{0,30}\b(open gus|surprise)\b)/,
    "bring-a-friend-member",
  ],
  [/\b(friends?|partner|girlfriend|boyfriend|wife|husband|ven)\b.{0,25}\b(become a member|get (a )?membership|join|invit\w*|lobby|faster|skip|blive medlem)\b/, "friend-membership"],
  [/\b(how (do|can) i|i want to|i'd like to|can i|hvordan)\b.{0,12}\b(join|become a member|sign ?up|apply|blive medlem|melde mig ind)\b|^(join|sign ?up)\??$/, "apply-for-membership"],
  [/\b(waiting list|waitlist|venteliste)\b(?!.{0,30}havnegade)/, "apply-for-membership"],
];

// First-time visitor questions (visitor.ts), checked after the FAQ intents and before the booking, hours and search rules.
const visitorIntents: [RegExp, string][] = [
  [/\b(how much|price|cost|costs)\b.{0,25}\b(one|single|a|per|each) (visit|session|entry|ticket|time)\b|\b(one|single|per) (visit|session|entry|ticket)\b.{0,20}\b(cost|price)\b/, "what-is-open-gus"],
  [/\b(wheelchair|accessib\w*|disab\w*|mobility|step-free|handicap\w*|kørestol)\b/, "site:accessibility"],
  [/\b(gift|gifts|gift ?cards?|vouchers?|present|gavekort|surprise)\b/, "site:gift"],
  [
    /\b(what|wat) (do|should|shall) i (need to )?bring\b|\bwhat to bring\b|\bbring for (my|a|the) first\b|\bbring\b.{0,15}\b(swimwear|swimsuit|swim ?suit|bikini|trunks|badetøj)\b|\btowels?\b|\bhåndklæde\w*/,
    "site:bring",
  ],
  [/\b(beginners?|newbies?|first[- ]timers?|suitable)\b/, "site:beginners"],
  [
    /\b(never (been|tried|done)|first (time|visit)|what happens|what('s| is) (a )?(sauna )?gus|how does (a |the )?(gus|session) work|how long (should|do|will|does|is)|plan to stay|what should i do)\b/,
    "site:first-visit",
  ],
  [
    /\bwhat (is|'s) (glaecier|glacier|this( place)?)\b|\bwhat do you (offer|do)\b|\b(spa|gym|wellness|bath ?house|sauna club)\b|\bwhy (should i )?(visit|come|go)\b|\bwhat can i (experience|do) there\b|\bwho are you\b|\bhvad er (glaecier|det her)\b/,
    "site:about",
  ],
  [
    /\b(open to|open for|for) (the public|everyone|everybody|anyone)\b|\b(can|could) (anyone|everyone|anybody) (visit|come)\b|\b(need|have) to be (a )?member\b|\bmembers only\b|\b(visit|come) (just )?(once|one time)\b|\b(just|simply) (turn|show) up\b|\bwalk[- ]?in\b|\bdrop by\b/,
    "site:access",
  ],
  [
    /^(?!.*(swimwear|bikini|naked|nude|swimsuit|trunks)).*\bpool\b.*\b(heated|warm|cold|temperature|seawater|sea water|salt\w*|fresh ?water|swim\w*|degrees)\b|\b(swim|heated|seawater)\b.{0,20}\bpool\b/,
    "site:pool",
  ],
  [/\b(coffee|café|cafe|food|snacks?|eat|kaffe)\b/, "site:coffee"],
  [/\b(showers?|lockers?|toilets?|restrooms?|bathrooms?|wc|luggage|suitcases?|storage|hair ?dryers?|bruse\w*)\b/, "site:unknown-facility"],
  [/\b(changing( rooms?)?|lounges?|relax\w*|facilit\w*|omklædning\w*)\b/, "site:facilities"],
  [/\b(dogs?|pets?|cats?|hund|water bottles?|bottles?)\b/, "site:unknown"],
  [/\b(mobile ?pay|apple pay|google pay|credit card|debit card|cash|payment methods?)\b|\bpay (on arrival|at the door|there|when i arrive|on site|in person)\b/, "site:payment"],
  [/\b(create|make|need|open)\b.{0,15}\b(an? )?(account|profile)\b/, "site:account"],
  [
    /\b(book|ticket\w*|how much|price|cost)\b.{0,25}\b(two|2|three|3|four|4|several|multiple|group|couple|both of us)\b|\b(two|2|three|3)\s*(people|persons|ppl|of us|guests|tickets)\b|\bticket for (my|a|her|him)\b|\b(take|bring) (my )?(gf|bf|girlfriend|boyfriend|partner|wife|husband|date)\b/,
    "site:group",
  ],
  [/\b(late|delayed|running late|forsinket)\b/, "site:late"],
  [/\bhow (do|can) i get (there|to)\b|\b(public transport|bus|metro|train|harbour bus|havnebus|bikes?|bicycles?|cycle|cykel|directions|walk from)\b/, "site:directions"],
  [/\bwhere (exactly )?(are|r|is) (you|u|glaecier|it|the sauna)\b|\b(located|location|address|adresse)\b|\bcentral copenhagen|city cent(re|er)\b|\bwhere (do i|to) (go|find)\b/, "site:location"],
  [/\b(interested in|tell me about|what do (i|you) get|includ\w*)\b.{0,25}\bmember\w*|\bmember\w*\b.{0,25}\binclud\w*/, "site:membership"],
  [/\bdifference\b|\bcompare\b|\bversus\b|\bvs\.?\b|\bcheapest\b|\bbest (way|option)\b/, "site:compare"],
  [/\bcancel\w* (whenever|any ?time|at any time)\b/, "cancel-membership"],
];
/** After these answers, "how much is it?" means Open Gus, membership or every option. */
const priceContext: Record<string, string> = {
  "try-without-membership": "what-is-open-gus",
  "site:access": "what-is-open-gus",
  "site:first-visit": "what-is-open-gus",
  "site:beginners": "what-is-open-gus",
  "site:group": "what-is-open-gus",
  "site:gift": "what-is-open-gus",
  "site:membership": "membership-price",
  "site:guest": "bring-a-friend-price",
  "site:about": "site:prices",
  "site:compare": "site:prices",
};
const holiday = /\b(christmas|xmas|new year'?s?|easter|holidays?|bank holiday|juleaften|jul|nytår\w*|påske|helligdag\w*)\b/;

const priceWords = /\b(how much|price|prices|pricing|cost|costs|fee|fees|pris|priser|koster)\b/;
const subjectWords = /\b(gus|member\w*|friend|baf|bring|student\w*|wristband|bracelet|visit\w*|start\w*|event|havnegade|medlem\w*|ven)\b/;
const cancelOnly = /^(how (do|can) i |can i )?(cancel|afmeld\w*|opsig\w*)\??$/;
/** A short question that leans on the previous answer: "and on Saturday?", "what about members?". */
const followUp = /^(and|what about|how about|also|og|hvad med)\b/;

/** The answer key for a question that matched one FAQ answer clearly, if any. */
function searchFaq(q: string): { key?: string; plausible: string[]; n: number } {
  const terms = words(q)
    .map((w) => synonyms[w] ?? w)
    .filter((w) => w.length > 1 && !filler.has(w) && !stop.has(w))
    .join(" ");
  const n = words(terms).length;
  if (!n) return { plausible: [], n };
  // A direct answer needs most terms to match, and well: on average more than a typo in the answer text (weight 1).
  const loose = search(index, terms, 0.5).sort((a, b) => (b.share ?? 0) - (a.share ?? 0) || b.score - a.score);
  const plausible = loose
    .filter((h) => h.score / n >= 1)
    .slice(0, 3)
    .map((h) => h.id);
  const top = loose[0];
  if (!top || (top.share ?? 0) < 0.66 || top.score / n < 1.5) return { plausible, n };
  // Answers that fit about equally well: one word ("membership") is too little to choose – ask. With more words, the
  // shortest question is the most specific match ("open gus" → "What is Open Gus?").
  const tied = loose.filter((h) => h.share === top.share && h.score >= top.score * 0.9);
  if (tied.length > 1 && n === 1) return { plausible, n };
  const length = (id: string) => words(byId.get(id)?.q ?? "").length;
  return { key: tied.sort((a, b) => length(a.id) - length(b.id))[0].id, plausible, n };
}

/**
 * The concierge's answer to a typed question. `last` is the previous reply, for follow-ups; `now` is injectable
 * for tests. A wrong answer is worse than a question back: below the confidence thresholds it asks or offers options.
 */
export function reply(question: string, now = new Date(), last?: Reply): Reply {
  const q = question.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ").trim();
  if (!q) return base("fallback", { confident: false });

  for (const [topic, re, ids, actions] of personal)
    if (re.test(q)) {
      // 249 DKK is both the fee per visit beyond ten and the off-peak Bring a Friend price: name both, decide neither.
      if (topic === "billing" && /\b249\b/.test(q)) return base("escalate", { topic: "fee249", suggest: ["visits-per-month", "bring-a-friend-price"], actions });
      const [answer] = ids;
      return answer ? faqReply(answer, { kind: "escalate", topic, actions, suggest: [] }) : base("escalate", { topic, actions });
    }

  if (/^(hi|hello|hey|hej|halløj|goddag|good (morning|afternoon|evening))\b[\s!.,]*$/.test(q)) return base("greeting");
  if (/^(thanks?|thank you|thx|tak|mange tak|great|perfect|ok(ay)?|cool|nice)\b[\s!.,a-z]*$/.test(q) && q.length < 30) return base("thanks");

  const day = dayIn(q, now);
  // Follow-ups on the previous answer.
  if (last && day !== undefined && words(q).length <= 4) {
    if (last.kind === "hours") return hoursReply({ day });
    if (last.kind === "availability") return calendarReply(day);
  }

  const ask = (key: string) => (visitor[key] ? siteReply(key) : faqReply(key));
  // Holidays: never the regular weekly hours as if they applied (sessions on a date still go to the calendar below).
  if (holiday.test(q) && /\b(open|opening|hours|close\w*|visit|come|åben\w*|lukket)\b/.test(q.replace(/open ?gus/g, "")) && !/\b(book\w*|session\w*|gus|seats?|spots?|tickets?|room)\b/.test(q))
    return siteReply("site:holiday");
  if (/refshale\w*.{0,40}havnegade|havnegade.{0,40}refshale|\b(both|two|2|all|other) locations?\b|\blocations? open\b/.test(q)) return siteReply("site:locations");
  // Follow-ups that change meaning with the previous answer.
  const lastKey = last?.answer ?? "";
  const lastFaq = faqIdOf(lastKey);
  if (/bring-a-friend/.test(lastFaq) && /\b(not|aren'?t|isn'?t|non)\b.{0,10}\bmembers?\b/.test(q)) return siteReply("site:guest");
  if (/bring-a-friend|site:guest/.test(lastKey + lastFaq) && /\bmembers?'? ?gus\b/.test(q)) return siteReply("site:guest-gus");
  if ((lastKey === "site:membership" || byId.get(lastFaq)?.category === "membership") && /\b(includ\w*|what do (i|you) get)\b/.test(q)) return siteReply("site:membership");

  if (/havnegade/.test(q)) return faqReply("havnegade");
  if (/\b(where|how)\b.{0,20}\b(log ?in|sign ?in|logge? ind)\b|^(log ?in|login|member login|sign ?in)\??$/.test(q)) return base("login", { actions: ["login"] });
  for (const [re, key] of intents) if (re.test(q)) return ask(key);
  for (const [re, key] of visitorIntents) if (re.test(q)) return ask(key);

  const bookingWords = /\b(book\w*|session\w*|gus|seats?|spots?|tickets?|room|space|plads\w*|billet\w*|reserv\w*)\b/.test(q);
  const dateWords =
    day !== undefined ||
    /\b(this|next) (week|weekend)\b|\b\d{1,2}(st|nd|rd|th)?\s*(of\s*)?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)|\b\d{1,2}[./]\d{1,2}\b|\b(christmas|new year|jul|nytår)\b/.test(q);
  if ((bookingWords && dateWords) || /\b(available|availability|seats? left|spots? left|sold out|fully booked|ledige?)\b/.test(q)) return calendarReply(day);
  if (/\b(how|where) (do|can) i book\b|^book( open gus| a session)?\??$|\bbook (a |an )?(ticket|session|open gus)\b/.test(q)) return calendarReply();

  const withoutGus = q.replace(/open ?gus/g, "");
  if (/\b(open|opens|opening|close|closes|closing|hours|lukker)\b|(?<![a-zæøå])åb(en|ent|ner|ningstid\w*)/.test(withoutGus) && !/\bwhat is\b/.test(withoutGus)) return hoursReply({ day });

  // "How much is it?" – the subject comes from the previous answer, or the visitor picks one.
  if (priceWords.test(q) && !subjectWords.test(q)) {
    if (priceContext[lastKey]) return ask(priceContext[lastKey]);
    const lastId = lastFaq;
    const cat = /bring-a-friend/.test(lastId) ? "bring-a-friend" : byId.get(lastId)?.category;
    if (cat === "open-gus") return faqReply("what-is-open-gus");
    if (cat === "membership" || last?.topic === "membership") return faqReply("membership-price");
    if (cat === "bring-a-friend") return faqReply("bring-a-friend-price");
    return siteReply("site:prices");
  }
  if (cancelOnly.test(q)) return base("clarify", { suggest: ["cancel-membership", "open-gus-cancellation", "members-gus"], confident: false });

  const { key, plausible, n } = searchFaq(q);
  if (key) return faqReply(key);
  if (plausible.length) return base("clarify", { suggest: plausible, confident: false });
  // A short follow-up nothing matched: offer what usually comes next after the previous answer.
  if (last?.suggest.length && (followUp.test(q) || n <= 2)) return base("clarify", { suggest: last.suggest, confident: false });
  return base("fallback", { suggest: ["try-without-membership", "membership-price", "what-is-open-gus"], actions: ["contact"], confident: false });
}

/**
 * Replies to a question that may ask about more than one thing ("How much is membership, and can I bring a friend?"):
 * each clearly answerable part gets its own reply (at most two); otherwise the single best reply.
 */
export function replies(question: string, now = new Date(), last?: Reply): Reply[] {
  const whole = reply(question, now, last);
  const parts = question
    .split(/\?\s*|\.\s+|,?\s+(?:and|also|plus|og)\s+(?=(?:can|could|how|what|when|where|is|are|do|does|will|kan|hvad|hvordan|hvornår|er)\b)/i)
    .map((p) => p.trim())
    .filter((p) => words(p).length >= 2);
  if (parts.length < 2) return [whole];
  const answered = parts.map((p) => reply(p, now, last)).filter((r) => r.confident && r.kind !== "greeting" && r.kind !== "thanks");
  const seen = new Set<string>();
  const distinct = answered.filter((r) => {
    const k = r.kind + (r.answer ?? r.topic ?? "");
    return !seen.has(k) && seen.add(k);
  });
  if (distinct.length < 2) return [whole];
  // A personal matter always comes first.
  return distinct.sort((a, b) => Number(b.kind === "escalate") - Number(a.kind === "escalate")).slice(0, 2);
}

// ---------------------------------------------------------------------------------------------------------------------
// AI answers (phase 2, only when NEXT_PUBLIC_CONCIERGE_API is set): the backend's reply is checked again here.

export type AiReply = { answer: string; sources: string[]; actions: ActionId[] };

/**
 * A backend reply the widget may show, or null to fall back to the deterministic reply. Plain text only (links come
 * from actions and sources), at least one real FAQ source, only allowlisted actions, and no number – price, time,
 * date – that isn't in the cited sources. Unconfirmed sources or `escalate` always add Contact.
 */
export function parseAiReply(json: unknown): AiReply | null {
  const r = json as { answer?: unknown; sourceIds?: unknown; actions?: unknown; escalate?: unknown } | null;
  if (!r || typeof r.answer !== "string" || !Array.isArray(r.sourceIds) || !Array.isArray(r.actions) || typeof r.escalate !== "boolean") return null;
  const answer = r.answer.trim();
  if (!answer || answer.length > 1200 || /<|https?:|www\.|\]\(/i.test(answer)) return null;
  const sources = r.sourceIds.filter((id): id is string => typeof id === "string" && knowledgeById.get(id)?.source === "faq");
  if (!sources.length || sources.length !== r.sourceIds.length || sources.length > 4) return null;
  const actions = r.actions.filter((a): a is ActionId => (actionIds as readonly unknown[]).includes(a));
  if (actions.length !== r.actions.length) return null;
  const cited = sources.map((id) => plain(byId.get(id)!.a) + " " + byId.get(id)!.q).join(" ");
  if ((answer.match(/\d+(?:[.:,]\d+)*/g) ?? []).some((n) => !cited.includes(n))) return null;
  if (r.escalate || worst(sources) !== "confirmed") actions.push("contact");
  return { answer, sources, actions: [...new Set(actions)] };
}
