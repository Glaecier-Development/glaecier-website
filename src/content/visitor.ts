// First-time visitor answers for the concierge (client brief "First-time customer stress test", 2026-12-17).
// Every fact is reused from the site's own copy – the dictionaries (en.ts: quicklinks, intro, facilities, book,
// membership, locations, giftCard) and the official FAQ (faq.ts) – and npm test checks that every number in them
// appears there. What the site doesn't say (showers, lockers, accessibility, payment methods, lateness, pool
// temperature, holiday hours) is answered "I can't confirm …" (`open`), and the concierge offers Contact.
// English only, like the FAQ the other answers come from.
import type { Page } from "@/content/links";

export type VisitorAnswer = {
  /** The question as shown on a suggestion button. */
  q: string;
  /** 1–3 sentences. */
  text: string;
  /** Something in it can't be confirmed from the site: phrased "I can't confirm …", Contact is offered. */
  open?: true;
  /** Where the visitor reads more on the site. */
  more?: { page: Page; hash?: string };
  actions: ("book" | "membership" | "lobby" | "havnegade" | "baf" | "directions" | "gift")[];
  /** Follow-up questions: FAQ ids or other visitor keys. */
  suggest: string[];
};

export const visitor: Record<string, VisitorAnswer> = {
  // quicklinks.body, intro, membership.details.intro, book.intro
  "site:about": {
    q: "What is Glaecier?",
    text: "Glaecier is a floating sauna community on the water at Refshaleøen in Copenhagen: a modern houseboat with a panorama sauna, a floating pool of clean, filtered water, changing rooms and quiet lounges. It’s a private members’ club, but anyone can visit through Open Gus – a guided sauna session for 399 DKK.",
    more: { page: "home", hash: "intro" },
    actions: ["book", "membership"],
    suggest: ["site:compare", "site:first-visit", "site:location"],
  },
  // try-without-membership (FAQ), book.intro, book.practical (price, paid online)
  "site:access": {
    q: "Can anyone visit?",
    text: "Anyone can visit through Open Gus – a guided sauna session for 399 DKK, booked and paid online beforehand. Outside Open Gus, Glaecier is a private members’ club, so there’s no day pass or drop-in.",
    more: { page: "book" },
    actions: ["book", "membership"],
    suggest: ["site:first-visit", "site:compare", "site:bring"],
  },
  // quicklinks.ways
  "site:compare": {
    q: "What’s the difference between Open Gus, membership and Bring a Friend?",
    text: "Open Gus needs no membership: a guided sauna session with dips in the floating pool, 399 DKK per session. Membership is for regular visits – up to 10 a month, priced by age from 299 DKK a month. Bring a Friend lets members bring up to two friends, from 249 DKK per guest.",
    more: { page: "home", hash: "welcome" },
    actions: ["book", "membership", "baf"],
    suggest: ["site:membership", "site:first-visit", "apply-for-membership"],
  },
  // book.expect, experiences.details.intro, book.practical (length: see the session's times). No round length: "about 12
  // minutes" is still to be confirmed (faqReview what-is-open-gus).
  "site:first-visit": {
    q: "What happens during a sauna session?",
    text: "On an Open Gus, a gusmaster pours water infused with essential oils over the hot stones and guides you through three rounds in the panorama sauna. Between rounds you dip into the floating pool, and afterwards there are light refreshments. Your session’s start and end times are in the calendar.",
    more: { page: "book", hash: "expect" },
    actions: ["book"],
    suggest: ["site:bring", "site:beginners", "try-without-membership"],
  },
  // book.intro ("open to everyone"), book.expect (guided). No health advice.
  "site:beginners": {
    q: "Is Open Gus suitable for beginners?",
    text: "Open Gus is open to everyone – no membership needed – and a gusmaster guides you through the whole session. I can’t give health advice, so I can’t confirm whether heat and cold suit you; if you’re unsure, check with your doctor first.",
    open: true,
    more: { page: "book", hash: "expect" },
    actions: ["book"],
    suggest: ["site:first-visit", "site:bring"],
  },
  // book.practical "Good to know", swimwear (FAQ). Towels provided or not: not on the site.
  "site:bring": {
    q: "What should I bring?",
    text: "Bring swimwear: swimwear bottoms are required in the sauna, where you also sit on a towel. I can’t confirm whether towels are provided, so bring your own to be safe.",
    open: true,
    more: { page: "faq", hash: "swimwear" },
    actions: ["book"],
    suggest: ["swimwear", "site:facilities", "site:first-visit"],
  },
  // quicklinks.body, facilities
  "site:facilities": {
    q: "What facilities are there?",
    text: "Glaecier is a modern houseboat with a panorama sauna looking out over the harbour, a floating pool of clean, filtered water, changing rooms, a pool deck and quiet lounges.",
    more: { page: "home", hash: "facilities-title" },
    actions: ["book"],
    suggest: ["site:pool", "site:bring", "site:unknown-facility"],
  },
  "site:unknown-facility": {
    q: "Are there showers, lockers or toilets?",
    text: "I can’t confirm that – the website doesn’t describe it. What it does describe: a panorama sauna, a floating pool of clean, filtered water, changing rooms, a pool deck and quiet lounges. Our Community team can answer anything else by email.",
    open: true,
    more: { page: "home", hash: "facilities-title" },
    actions: [],
    suggest: ["site:bring", "site:first-visit"],
  },
  "site:unknown": {
    q: "Something the website doesn’t cover",
    text: "I can’t confirm that – Glaecier’s website and FAQ don’t cover it. Our Community team can answer by email.",
    open: true,
    actions: [],
    suggest: ["site:first-visit", "site:facilities"],
  },
  // facilities.details.pool, swimwear (FAQ: "In the pool, you may swim with or without swimwear").
  "site:pool": {
    q: "Tell me about the pool",
    text: "The floating pool of clean, filtered water is where you cool off between sauna rounds – a natural transition from heat to cold – and you may swim in it. I can’t confirm its temperature or whether it’s seawater.",
    open: true,
    more: { page: "home", hash: "facilities-title" },
    actions: ["book"],
    suggest: ["swimwear", "site:first-visit"],
  },
  // facilities.details.lounge, book.expect (light refreshments)
  "site:coffee": {
    q: "Can I buy coffee?",
    text: "The lounge is a place to unwind with a cup of coffee, and an Open Gus ends with light refreshments. I can’t confirm whether coffee is sold or what it costs.",
    open: true,
    actions: [],
    suggest: ["site:facilities", "site:first-visit"],
  },
  "site:accessibility": {
    q: "Is Glaecier wheelchair accessible?",
    text: "I can’t confirm wheelchair access or other accessibility details – the website doesn’t describe them. Please ask our Community team before you visit, so they can tell you what to expect.",
    open: true,
    actions: [],
    suggest: ["site:location", "site:facilities"],
  },
  // book.practical (price: "paid online when you book"; booking: "reserve and pay in Glaecier's booking system")
  "site:payment": {
    q: "How do I pay for Open Gus?",
    text: "Open Gus is paid online when you book, in Glaecier’s booking system – so you pay before you come, not on arrival. I can’t confirm which payment methods, such as MobilePay, it accepts.",
    open: true,
    more: { page: "book" },
    actions: ["book"],
    suggest: ["site:account", "open-gus-cancellation"],
  },
  "site:account": {
    q: "Do I need an account to book?",
    text: "You pick a session in the live calendar, then reserve and pay in Glaecier’s booking system. I can’t confirm whether that requires creating an account.",
    open: true,
    more: { page: "book" },
    actions: ["book"],
    suggest: ["site:payment", "site:first-visit"],
  },
  // book.practical (399 DKK per session, free spots), giftCard (per ticket), what-is-bring-a-friend (FAQ)
  "site:group": {
    q: "Can I book for more than one person?",
    text: "Open Gus is 399 DKK per ticket, and the live calendar shows how many spots are free in each session. I can’t confirm whether several tickets can be bought in one booking. Members can also bring up to two friends with Bring a Friend.",
    open: true,
    more: { page: "book" },
    actions: ["book", "gift"],
    suggest: ["site:gift", "what-is-bring-a-friend"],
  },
  // guests who aren't members: what-is-bring-a-friend, bring-a-friend-member, bring-a-friend-price (FAQ)
  "site:guest": {
    q: "What if my friend isn’t a member?",
    text: "That’s what Bring a Friend is for: a member can bring up to two friends, with a ticket bought in the Glaecier app once you’re there – from 249 DKK per guest. Without a member, your friend can visit through Open Gus.",
    more: { page: "bringAFriend" },
    actions: ["baf", "book"],
    suggest: ["bring-a-friend-price", "how-bring-a-friend-works"],
  },
  // bring-a-friend-member (FAQ: "It is not permitted to bring guests to Membersgus sessions"; a friend can book a
  // non-member ticket, 399 DKK, while the member books their own spot in the app)
  "site:guest-gus": {
    q: "Can guests join Members Gus?",
    text: "No – guests can’t join Members Gus, and a member who brings one can be suspended. To share a gus with a friend, join an Open Gus together: you book your member spot in the app, and your friend books a regular ticket for 399 DKK.",
    more: { page: "faq", hash: "bring-a-friend-member" },
    actions: ["book", "baf"],
    suggest: ["open-gus-for-members", "how-bring-a-friend-works"],
  },
  "site:late": {
    q: "What if I’m late?",
    text: "I can’t confirm what happens if you arrive late for an Open Gus – the website doesn’t say. If you’re running late, write to our Community team.",
    open: true,
    actions: [],
    suggest: ["open-gus-cancellation", "site:first-visit"],
  },
  // giftCard (VERIFIED with the client 2026-11-24: any number of tickets, ordered by email; glaecier.com sells none online)
  "site:gift": {
    q: "Do you have gift cards?",
    text: "Yes – Glaecier’s gift cards are Open Gus tickets at 399 DKK each. Buy as many as you like; each ticket is used on its own. You order them by email to community@glaecier.com – the gift card page has the details.",
    more: { page: "giftCard" },
    actions: ["gift"],
    suggest: ["what-is-open-gus", "site:first-visit"],
  },
  // locations.visit, book.practical (address), locations.havnegade
  "site:location": {
    q: "Where is Glaecier?",
    text: "Glaecier Refshaleøen is at Refshalevej 143, 1432 Copenhagen – at the end of the pier opposite La Banchina, surrounded by water with a view across the city. A second location, Havnegade, is expected to open in early 2027.",
    more: { page: "home", hash: "visit" },
    actions: ["directions"],
    suggest: ["site:directions", "parking", "site:locations"],
  },
  // locations.visit, parking (FAQ). Public transport and bike parking: not on the site.
  "site:directions": {
    q: "How do I get there?",
    text: "Glaecier is at Refshalevej 143, at the end of the pier opposite La Banchina – “Directions” opens the route in your maps app. I can’t confirm public transport or bike parking details. There’s no car parking at the pier; the nearest public parking is a few minutes’ walk away.",
    open: true,
    more: { page: "home", hash: "visit" },
    actions: ["directions"],
    suggest: ["parking", "site:location"],
  },
  // locations (status, havnegade), membership.paths
  "site:locations": {
    q: "What’s the difference between Refshaleøen and Havnegade?",
    text: "Refshaleøen is open now, at Refshalevej 143 at the end of the pier. Havnegade is the upcoming second location, directly on the water in the heart of Copenhagen – expected to open in early 2027, with the address and opening date to be confirmed. Membership at Refshaleøen starts in the lobby; for Havnegade, you join the waitlist.",
    more: { page: "home", hash: "visit" },
    actions: ["lobby", "havnegade"],
    suggest: ["havnegade", "apply-for-membership"],
  },
  // glaecier-opening-hours (FAQ: hours may vary due to special events), try-without-membership (FAQ: the days around
  // Christmas and New Year are reserved for members only), book.sessions
  "site:holiday": {
    q: "Are you open on holidays?",
    text: "I can’t confirm opening hours for a particular holiday – members’ hours can change around special events. The FAQ notes that the days around Christmas and New Year are reserved for members only; the live calendar shows every Open Gus date.",
    open: true,
    actions: ["book"],
    suggest: ["try-without-membership", "live:open-hours"],
  },
  // membership.story, membership.priceLine, membership.paths. No Open Gus member price: 99 DKK is unconfirmed (faqReview
  // open-gus-for-members) and the concierge's FAQ answer says it can't confirm it.
  "site:membership": {
    q: "What do I get as a member?",
    text: "Members come whenever it suits them – up to 10 visits a month – with Members Gus, member events, a member price for Open Gus, the chance to bring up to two friends, and discounts at local shops. Membership is priced by age from 299 DKK a month, and it starts in the free lobby.",
    more: { page: "home", hash: "membership" },
    actions: ["lobby", "membership"],
    suggest: ["membership-price", "apply-for-membership", "membership-students"],
  },
  // quicklinks.ways, membership.priceLine, bring-a-friend-price (FAQ)
  "site:prices": {
    q: "What does it cost?",
    text: "Open Gus, for anyone: 399 DKK per session. Membership: priced by age, from 299 DKK a month plus a 399 DKK start-up fee. Bring a Friend, for members’ guests: 249 or 349 DKK per visit, depending on the time.",
    actions: ["book", "membership"],
    suggest: ["what-is-open-gus", "membership-price", "bring-a-friend-price"],
  },
};
