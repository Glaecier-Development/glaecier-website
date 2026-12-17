// GLAECIER FAQ – content from the official FAQ (glaecier.com/en/faq-en/, copied 2026-12-01, page last modified
// 2026-01-23), generated with light corrections: typos and spacing, links to this site's own booking and sign-up, and
// the opening hours shown live from the API (the official page still lists 6 AM). One question is not on the official
// FAQ: "havnegade", written only from copy already approved elsewhere on this site. Ids are the stable #fragments of
// each question: never rename one. Keywords, related questions, actions and the popular selection are hand-curated.
// No path aliases, so scripts/check-faq-search.mjs can import this file with Node.
//
// Answer markup: a string is a paragraph (newlines are line breaks) with **bold**, *italic* and [text](href) links;
// href "page:book" / "page:signup" / "page:baf" point at this site's pages. { list }, { heading } and { hours } are the other blocks.

export type FaqBlock = string | { list: string[] } | { heading: string } | { hours: true };
/** book → the booking page, lobby → Join the lobby and havnegade → Join the Havnegade waitlist (sign-up pop-up),
 *  contact → email the community team. */
export type FaqAction = "book" | "lobby" | "havnegade" | "contact";
export type FaqItem = { id: string; q: string; a: FaqBlock[]; keywords: string[]; related: string[]; action?: FaqAction };
export type FaqCategory = { id: string; title: string; items: FaqItem[] };

/** Shortcuts at the top, hand-picked by the client (2026-12-01) – not a ranking: no search or popularity data exists. */
export const popularFaq = [
  { id: "apply-for-membership", label: "Becoming a member" },
  { id: "membership-price", label: "Membership prices" },
  { id: "what-is-open-gus", label: "Booking Open Gus" },
  { id: "bring-a-friend-member", label: "Bringing a friend" },
  { id: "lost-wristband", label: "Lost wristbands" },
  { id: "glaecier-opening-hours", label: "Opening hours" },
];

export const faq: FaqCategory[] = [
  {
    id: "visiting",
    title: "Let's go to Glaecier",
    items: [
      {
        id: "glaecier-opening-hours",
        q: "What are the Opening Hours of Glaecier?",
        a: [
          "Glaecier is a private members club. **The opening hours below are for members only:**",
          {
            hours: true,
          },
          "Please note: Opening hours may vary due to special events. Members will be notified of any changes in advance.",
          "**If you’re not a member** but would like to experience Glaecier, you can join one of our Open Gus saunagus sessions. [Book your ticket here](page:book).",
        ],
        keywords: ["hours", "open", "opening", "closing", "time", "schedule"],
        related: ["try-without-membership", "what-is-open-gus", "visits-per-month"],
        action: "book",
      },
      {
        id: "lost-and-found",
        q: "I forgot something at Glaecier - what to do?",
        a: [
          "**For members:**\nHurry back — or check the Lost & Found basket in the lobby near the entrance next time you visit.\nSoft items like clothes and towels will be placed in the basket.\nHard items such as jewelry, or toiletry bags will be locked away for safekeeping. In that case, feel free to email us or speak to a staff member if you see one.\nRemember, keeping track of lost items is a community effort — so if you find something, please drop it in the basket.\n**The Lost & Found will be cleared on the last Friday of every month.**\nThanks for being a considerate member!",
          "**For non-members:**\nIf you visited Glaecier as a guest or joined one of our Open Gus sessions and forgot something, you’re very welcome to reach out to us at community@glaecier.com.\nWe’ll be happy to check if we’ve found your item and arrange a convenient pickup time during our reception hours on Tuesdays from 15:00 to 19:00.",
        ],
        keywords: ["lost", "found", "forgot", "forgotten", "left"],
        related: ["meet-staff", "email-replies"],
      },
      {
        id: "try-without-membership",
        q: "Can I try Glaecier without being a member?",
        a: [
          "Absolutely! As a non-member you are welcome to join our Open Gus saunagus session. Simply book your tickets here: [Open Gus Booking](page:book)",
          "Glaecier is a private members club, which means it’s not possible to visit Glaecier outside of the Open Gus sessions. **A daypass is not available.**",
          "You are also free to apply for a regular membership, if you live in Denmark and want to be part of the community. You can read more and apply for membership [here](page:signup).",
          "**The days around Christmas and New Year are also reserved for members only.**",
        ],
        keywords: ["day pass", "daypass", "guest", "visit", "non-member", "drop in", "christmas"],
        related: ["what-is-open-gus", "apply-for-membership", "open-gus-cancellation"],
        action: "book",
      },
    ],
  },
  {
    id: "membership",
    title: "How to become a member of Glaecier",
    items: [
      {
        id: "apply-for-membership",
        q: "How do I apply for a membership at Glaecier?",
        a: [
          "Our membership process is simple — but a little different than a traditional waiting list:",
          "**1. Sign up for the lobby**\nTo get started, head to our [Sign Up page](page:signup). This takes you to our Lobby, which is a free and non-binding space where you submit your application and wait to potentially receive an invitation to join the club.",
          "**2. Wait for an invitation**\nThe Lobby isn’t a classic, chronological waiting list. Instead, it functions as a pool of applicants. New members are selected at random to ensure a diverse and balanced community — which means invitations aren’t sent out in the order people sign up. Some may receive an invite quickly, while others may wait longer.",
          "When it’s your turn, you’ll receive an invitation to attend a mandatory intro session before officially becoming a member.",
        ],
        keywords: ["join", "lobby", "waiting list", "waitlist", "sign up", "signup", "invitation", "apply"],
        related: ["membership-price", "havnegade", "friend-membership"],
        action: "lobby",
      },
      {
        id: "membership-price",
        q: "What does a Glaecier membership cost?",
        a: [
          "Our membership pricing is based on age group. Prices are per month.",
          {
            heading: "Current prices",
          },
          "**Students (all ages): 299 DKK/month\nAges 18–24: 299 DKK/month\nAges 25–29: 349 DKK/month\nAges 30–65: 449 DKK/month\nAges 65+: 349 DKK/month**",
          {
            heading: "From 1 January 2027",
          },
          "**Ages 18–24 and students: 299 DKK/month\nAges 25–29: 399 DKK/month\nAges 30–65: 499 DKK/month\nAges 65+: 399 DKK/month**",
          "There is a one-time **startup fee of 399 DKK**.",
          "**Cancellation**:\nThe notice period is one month, effective from the 1st of the month.\nThe membership has an initial binding period of three months.",
          "**Important note for students:**\nIf you wish to register with the student discount, you’ll need to manually send us a valid student ID with a visible expiry date to community@glaecier.com.\nPlease only send your student ID after you’ve received an invitation to join and completed your mandatory intro session.\nTo ensure valid use of student IDs, we ask for confirmation from your institution’s service desk before applying the student discount.\n*We only approve the student membership if your education is eligible for SU (the Danish student grant).*",
        ],
        keywords: ["price", "cost", "fee", "student", "discount", "startup", "binding", "su"],
        related: ["apply-for-membership", "monthly-charge", "cancel-membership"],
        action: "lobby",
      },
      {
        id: "havnegade",
        q: "When does Havnegade open, and how do I join the waitlist?",
        a: [
          "Havnegade is our upcoming location – directly on the water in the heart of Copenhagen. Opening is expected in early 2027; the address and opening date will be confirmed later.",
          "Joining the Havnegade waitlist is free and non-binding and simply registers your interest. You’ll be among the first to hear when membership opens.",
          "Prices for Havnegade have not been published yet.",
        ],
        keywords: ["havnegade", "new location", "second location", "2027", "opening", "waitlist", "waiting list", "pre-register", "preregister", "pre-registration", "city"],
        related: ["apply-for-membership", "membership-price"],
        action: "havnegade",
      },
    ],
  },
  {
    id: "open-gus",
    title: "Open Gus",
    items: [
      {
        id: "what-is-open-gus",
        q: "What is Open Gus?",
        a: [
          "**Open Gus is your chance to experience the Glaecier facilities without a membership — for just 399 DKK.**",
          "Open Gus runs on Tuesdays and Saturdays. See the calendar for session times and additional dates – it always shows the seats still available.",
          "A Gus session is a traditional sauna ritual where water infused with essential oils is poured onto hot stones, releasing steam and creating an intense, immersive heat. Each session includes three sauna rounds of approximately 12 minutes, guided by a skilled Gus master. Between rounds, you’ll have time to cool off in the outdoor pool and recharge with light refreshments.",
          "This practice is known to promote relaxation, detoxification, and improved circulation.",
          "**[See available times and book your seat](page:book).**",
        ],
        keywords: ["tuesday", "saturday", "ticket", "book", "booking", "non-member", "ritual", "sauna"],
        related: ["open-gus-cancellation", "open-gus-for-members", "try-without-membership"],
        action: "book",
      },
      {
        id: "open-gus-for-members",
        q: "I am a member. Can I sign up for Open Gus?",
        a: [
          "Yes! As a Glaecier member, you’re welcome to join an Open Gus session at a special member price of **99 DKK**.\nThis can be a great opportunity to experience a Gus with a friend who isn’t a member.",
          "**Here’s how it works:**",
          "**You**, as a member, book your spot via the **Glaecier app**. The 99 DKK fee will be automatically charged to your Glaecier account. **Your friend**, who is not a member, books their ticket via our **website** at the standard price of **399 DKK**.\nPlease make sure there are available spots for both you and your friend on the app and website before you each book individually.\nWhen attending an Open Gus as a member, please wait at the gate together with the other participants. We need the time and space between sessions to clean and prepare the area.",
        ],
        keywords: ["member price", "app", "friend", "99"],
        related: ["what-is-open-gus", "bring-a-friend-member", "open-gus-cancellation"],
      },
      {
        id: "open-gus-cancellation",
        q: "What is the Cancellation Policy for Open Gus?",
        a: [
          "If you need to cancel your Open Gus booking with Glaecier Community, please email us at community@glaecier.com **at least 24 hours before the scheduled session**.",
          "**Cancellations made more than 24 hours in advance** are eligible for a full refund.",
          "**Cancellations made less than 24 hours before** the event are non-refundable.",
          "Thank you for your understanding and cooperation.",
        ],
        keywords: ["refund", "cancel", "cancellation", "24 hours", "reschedule"],
        related: ["what-is-open-gus", "waiting-list-cancellation"],
      },
    ],
  },
  {
    id: "members",
    title: "For Glaecier members",
    items: [
      {
        // VERIFIED 249 DKK per visit from the 11th visit in a calendar month: membership terms (glaecier.com/glaeciers-membership-and-subscription-terms/, last updated 2026-06-23) §8, checked 2026-12-17.
        id: "how-membership-works",
        q: "How does it work?",
        a: [
          "Members with an active payment agreement can visit Glaecier up to 10 times per month. Joining a member gus sessions, events, and general use of the facilities outside of scheduled sessions count towards these 10 visits.",
          "If you wish to join a member gus, please book your session in the app — this grants you permission to participate. If you simply wish to enjoy the facilities, you are welcome to use the outdoor area, lounge, or sauna.",
          "As a member, you may stay and use the facilities for as long as you like within your booked time. However, if you are not booked for a gus session, you may not use the facilities during that session out of respect for the members who are participating.The same rule applies during events.",
          "*If this rule is violated, the member may receive a temporary suspension. Membership fees will still apply during this period, as the suspension is considered a disciplinary measure rather than a cancellation.*",
          "Members who check in **more than 10 times** a month will be charged a fee of 249 DKK per additional visit and may face suspension for any breach of the rules.",
        ],
        keywords: ["rules", "visits", "suspension", "booking", "app"],
        related: ["visits-per-month", "members-gus", "gus-check-in"],
      },
      {
        id: "friend-membership",
        q: "I am a member, but I want my friend to be as well. Is there something I can do?",
        a: [
          "As a member, there is nothing you can do to influence the process of membership offering; it is entirely random. You can simply enjoy your membership at Glaecier and patiently await your friend’s offer of membership.",
        ],
        keywords: ["friend", "invite", "invitation", "random"],
        related: ["apply-for-membership", "bring-a-friend-member"],
      },
      {
        id: "waiting-list-cancellation",
        q: "I have a spot on the waiting list, but I'm not sure I can make it in time?",
        a: [
          "You can cancel a gus or event up to 2 hours before it starts – however, if you are moved from the waiting list to a confirmed spot shortly before the cancellation deadline, it is the member’s own responsibility to cancel if they are unable to attend.",
        ],
        keywords: ["waiting list", "cancel", "deadline", "2 hours"],
        related: ["members-gus", "gus-check-in"],
      },
      {
        id: "bring-a-friend-member",
        q: "Can I bring a friend to Glaecier?",
        a: [
          "Certainly! As a member, you’re welcome to bring up to two friends at a time during normal member opening hours.",
          "To do so, simply purchase a Bring a Friend ticket in the Glaecier app once you are at Glaecier. Please note: the ticket (reservation) is only valid for 10 minutes. If it’s not used within that time, the charge will be automatically refunded – and you can always make a new reservation. After purchase, scan the QR code to print the temporary wristbands for your guests.",
          "**Note: It is not permitted to bring guests to Membersgus sessions. If a member brings a guest to a membergus the member will be suspended.**",
          "If you’d like to experience a saunagus with a friend, you can:",
          "– Book your own member spot for an Open Gus session in the app (special price: 99 DKK).",
          "– Ask your friend to book a non-member ticket on our website under [Book](page:book) (399 DKK) .",
          "Please note: There are only a limited number of member spots available during Open Gus to ensure space for non-members to explore our facilities.",
          "On the **last Monday of each month** between 2 pm and 4:30 pm, you’re welcome to bring a guest aged 12 or older. Normally, Glaecier is 18+, but we’ve introduced this gentle initiative to help younger guests connect more deeply with their body and mind, and to encourage cosy, meaningful family time for the members who already use Glaecier.",
        ],
        keywords: ["guest", "friend", "baf", "plus one", "family", "12"],
        related: ["how-bring-a-friend-works", "bring-a-friend-price", "open-gus-for-members"],
        action: "book",
      },
      {
        id: "forgotten-wristband-gate",
        q: "Can I bring a person through the gates who has forgotten their bracelet?",
        a: [
          "**No**. Everyone must scan their own bracelet to enter. Letting someone in by following behind (“tailgating”), even if they’ve just forgotten their bracelet, is not allowed and may result in a temporary suspension of one month, or expulsion. Thanks for helping us keep the community safe and fair!",
        ],
        keywords: ["bracelet", "wristband", "tailgating", "gate", "forgot"],
        related: ["without-wristband", "using-your-wristband"],
      },
      {
        id: "members-gus",
        q: "What is Members Gus?",
        a: [
          "A Member Gus is a special sauna experience created by our members, for our members.Each week, we host Member Gus sessions with different themes and focuses – all offered free of charge for Glaecier members.",
          "Our gusmasters are fellow members who volunteer their energy and creativity to create unique sauna moments for the community. They are not necessarily certified professionals – we value the person behind the gus, the energy they bring, and how they contribute to the Glaecier spirit. As a gusmaster in Glaecier, you receive a complimentary membership as a thank-you for your contribution.",
          "We don’t categorize or label our gus sessions – for us, it’s about authentic connection. We believe no one should be asked to perform a “happy upbeat gus” when what they really want to share is calm and grounding. At Glaecier, it’s about finding the gusmaster whose energy matches yours – and recharging together in the sauna.",
          "Joining a gus without a booking goes against our community rules and may lead to **1 month suspension.** We appreciate your understanding and support in helping us keep Glaecier a trust-based sauna club.",
          "If you’re a member and would like to become a gusmaster, we’d love to hear from you! Write to us at [community@glaecier.com](mailto:community@glaecier.com).",
          {
            heading: "How to participate",
          },
          {
            list: [
              "Book your spot through the Glaecier app — only participate if you’ve booked a place.",
              "If you can’t join, cancel at least 2 hours before the session starts. Failure to cancel or not showing up will result in a no-show fee of 199 DKK charged to your account.",
              "You’ll be automatically checked in when you scan your Glaecier wristband at the entrance within 60 minutes before the session starts.",
              "Arriving more than 10 minutes late will also result in a no-show fee of 199 DKK.",
              "Be respectful of the experience: if a gus round is active when you arrive, please wait until the next round before entering the sauna.",
            ],
          },
        ],
        keywords: ["gusmaster", "member gus", "no-show", "late", "book"],
        related: ["gus-check-in", "waiting-list-cancellation", "how-membership-works"],
      },
      {
        id: "gus-check-in",
        q: "When can I check in for a gus session?",
        a: [
          "As a member, you can check in at the earliest one hour before your gus session. You are of course welcome to arrive earlier and enjoy the facilities, but before the session starts you will need to go out and scan your wristband at the gate to be officially checked in. This does not count as an extra day pass.",
        ],
        keywords: ["check in", "check-in", "arrive", "scan"],
        related: ["members-gus", "using-your-wristband"],
      },
      {
        id: "member-benefits",
        q: "Are there other Members' benefits?",
        a: [
          "Of course!\nAs a Glaecier member you will be invited to frequent activities, enjoy exclusive discounts at local shops and through exciting brand collaborations, and meet an inspiring mix of people who share the same passion for cold and heat exposure.",
          "We also host special Thursday events from time to time, where guest brands, creators, and inspiring individuals come to entertain, educate, and enrich our members with new knowledge and experiences. These events are included in your membership – no extra cost, just more value and inspiration.",
          "Are you a member with a vision, a story, or a brand you’d love to share with the Glaecier community? We’d love to help you grow and showcase what you do. Write to us at [community@glaecier.com](mailto:community@glaecier.com) – we’re always excited to collaborate with our members.",
        ],
        keywords: ["benefits", "discount", "perks", "events", "thursday"],
        related: ["members-gus", "book-an-event"],
      },
      {
        id: "monthly-charge",
        q: "It looks like my monthly charge is too high. What could the problem be?",
        a: [
          "The Glaecier membership fee is paid in advance. This means that on the first of every month, you will pay for that month. For new members joining Glaecier at any point during a given month, it’s important to note that they will typically pay for the rest of that current month and for the following month, which can sometimes lead to initial confusion.",
          "Be mindful, that all purchases such as protein bars, Bring a Friend tickets, electrolytes etc. will be added to your monthly charge.",
          "If you have any doubts about your Glaecier payment, please reach out to us at community@glaecier.com",
        ],
        keywords: ["payment", "invoice", "charge", "bill", "overcharged", "pay"],
        related: ["membership-price", "cancel-membership", "bring-a-friend-price"],
      },
      {
        id: "pause-membership",
        q: "Can I pause my membership?",
        a: ["It is not possible to pause a Glaecier membership."],
        keywords: ["pause", "freeze", "hold", "break"],
        related: ["cancel-membership", "member-terms"],
      },
      {
        id: "cancel-membership",
        q: "How do I terminate my membership at Glaecier?",
        a: [
          "To terminate your Glaecier membership, simply send an e-mail to community@glaecier.com.",
          "We’re always looking to improve, so if you choose to cancel, we’d really appreciate hearing your feedback or reasons for leaving – it helps us make Glaecier even better for our community.",
        ],
        keywords: ["terminate", "cancel", "quit", "end", "stop", "notice", "leave"],
        related: ["pause-membership", "member-terms", "membership-price"],
      },
      {
        id: "member-terms",
        q: "Are there specific Terms and Conditions that apply to members?",
        a: [
          "Yes. All members are bound by our current Terms and Conditions, which govern membership rights, responsibilities, and conduct. You can review the full Terms and Conditions [here](https://glaecier.com/glaeciers-membership-and-subscription-terms). We encourage all members to read them carefully, as continuing membership implies acceptance of these terms.",
        ],
        keywords: ["terms", "conditions", "rules", "contract"],
        related: ["cancel-membership", "how-membership-works"],
      },
    ],
  },
  {
    id: "bring-a-friend",
    title: "Bring a Friend",
    items: [
      {
        id: "what-is-bring-a-friend",
        q: 'What is "Bring a Friend"?',
        a: [
          "Our “Bring a Friend”-concept gives you the opportunity to share the Glaecier experience with your friends. You can introduce your friends to Glaecier, and share the amazing experience together.\n[Read more about Bring a Friend](page:baf)",
        ],
        keywords: ["guest", "baf", "friend"],
        related: ["how-bring-a-friend-works", "bring-a-friend-price"],
      },
      {
        id: "how-bring-a-friend-works",
        q: 'How does "Bring a Friend" work?',
        a: [
          "1: To bring a friend to Glaecier, you go to Glaecier with your friend and then when you have arrived you go to the Glaecier app to buy the entrance ticket for your friend. The QR code that comes to your screen will then be scanned on the scanner inside and a temporary wristband will be printed.",
          "2: Make sure your friend wears it throughout your stay.",
          "3: You can stay for 2 hours with your friend.",
          "4: You can bring as many different friends as you like, but only two at a time.",
          "5: It is your responsibility to ensure that your guests follow our community guidelines, such as our greeting etiquette.",
          "6: Please note that bringing friends (BAF) is not allowed on Tuesdays after 6:30 PM and Thursdays after 5:00 PM.",
          "If you’d like to bring a friend to an Open Gus session, you must:",
          {
            list: ["Book your own Member spot through the app, and", "Book a separate Open Gus ticket for your friend through our website."],
          },
        ],
        keywords: ["guest", "baf", "ticket", "qr", "app", "two friends"],
        related: ["bring-a-friend-price", "bring-a-family-member", "open-gus-for-members"],
      },
      {
        id: "bring-a-friend-price",
        q: 'What does "Bring a Friend" cost?',
        a: [
          "**Entrance fee:** 249 DKK / 349 DKK per visit (Off peak / Peak Hours) Peak hours is: Monday – Friday; 7 – 9 AM and 5 – 8 PM. Saturday – Sunday; 9 – 11 AM and 6 – 8 PM.",
          "Amounts will be billed to your Glaecier account.",
        ],
        keywords: ["price", "cost", "peak", "off peak", "baf"],
        related: ["how-bring-a-friend-works", "monthly-charge"],
      },
      {
        id: "bring-a-family-member",
        q: "Bring a family member",
        a: [
          "On the **last Monday of each month** between 2 pm and 4:30 pm, you’re welcome to bring a guest aged 12 or older. Normally, Glaecier is 18+, but we’ve introduced this gentle initiative to help younger guests connect more deeply with their body and mind, and to encourage cosy, meaningful family time for the members who already use Glaecier.",
          "It works just the way BAF tickets does, but with younger guests.",
        ],
        keywords: ["family", "child", "children", "kid", "kids", "12", "monday"],
        related: ["how-bring-a-friend-works", "bring-a-friend-price"],
      },
    ],
  },
  {
    id: "wristband",
    title: "Personal wristband and access",
    items: [
      {
        id: "using-your-wristband",
        q: "How do I use my Glaecier wristband?",
        a: [
          "Your Glaecier wristband is strictly personal and serves as your access card to the Glaecier facilities. It is essential that you wear it at all times when entering and using our facilities. All members are required to scan their own Glaecier wristband both when entering and leaving the boat. Even if the gate is already open or you arrive with another member, it is still required that you scan your own wristband for proper tracking and security.",
          "Note: Failure to comply with the rules regarding the use of the membership wristband may result in the termination of your membership.",
          "It is not allowed to enter Glaecier if your wristband does not work or if you forgot to bring it. In that case you need to contact us at: community@glaecier.com and await a solution or go home and pick up your wristband and come back.",
          "It is also not allowed to jump the gate or to find other creative solutions to enter Glaecier if your wristband doesn’t work or if you forgot it at home. This can lead to termination of your membership.",
        ],
        keywords: ["bracelet", "wristband", "access", "gate", "scan", "band"],
        related: ["lost-wristband", "lending-wristband", "forgotten-wristband-gate"],
      },
      {
        id: "without-wristband",
        q: "Can I use Glaecier without my wristband?",
        a: ["No. You must always wear a Glaecier wristband when using the Glaecier facilities. Not wearing your wristband may result in losing your membership."],
        keywords: ["bracelet", "wristband", "forgot"],
        related: ["lost-wristband", "using-your-wristband"],
      },
      {
        // VERIFIED 300 DKK replacement fee: membership terms (glaecier.com/glaeciers-membership-and-subscription-terms/, last updated 2026-06-23), "Membership card/access", checked 2026-12-17.
        id: "lost-wristband",
        q: "I have lost my wristband, what can I do?",
        a: [
          "If you happen to lose your Glaecier wristband, you can request a replacement by contacting us via email at community@glaecier.com or come to the reception at Glaecier on Tuesdays between 3 to 5 PM. We will arrange a suitable method for you to collect your new Glaecier wristband and charge your account 300 DKK for the replacement.",
        ],
        keywords: ["bracelet", "wristband", "replacement", "lost", "new"],
        related: ["without-wristband", "meet-staff"],
      },
      {
        id: "lending-wristband",
        q: "Can I lend out my Glaecier wristband?",
        a: [
          "No. Your Glaecier wristband is strictly personal. Lending your wristband out, whether to a member or a non-member, will result in a permanent ban from the Glaecier community and termination of your membership.",
        ],
        keywords: ["bracelet", "wristband", "lend", "borrow", "share"],
        related: ["using-your-wristband", "forgotten-wristband-gate"],
      },
    ],
  },
  {
    id: "using-glaecier",
    title: "Use of Glaecier",
    items: [
      {
        id: "swimwear",
        q: "Can I use Glaecier without wearing swimwear?",
        a: [
          // Client, 2026-12-11: swimwear bottoms are required in the sauna (stricter than the official FAQ's wording).
          "**In the sauna, you must wear swimwear bottoms and sit on a towel.**",
          "In the pool, you may swim with or without swimwear – it’s up to you. Just be considerate and cover up when you move around the club or walk between the sauna and the pool.",
        ],
        keywords: ["naked", "nude", "towel", "clothes", "swimsuit", "bottoms", "swim shorts", "bikini"],
        related: ["sauna-rules", "photos"],
      },
      {
        // VERIFIED 249 DKK per visit from the 11th visit in a calendar month: membership terms (glaecier.com/glaeciers-membership-and-subscription-terms/, last updated 2026-06-23) §8, checked 2026-12-17.
        id: "visits-per-month",
        q: "How often can I use Glaecier?",
        a: [
          "Members with an active membership can visit Glaecier up to 10 times per month in total. Each time you show up counts as one visit – whether you take part in a scheduled gus session, a member activity, or simply use the sauna.",
          "If you exceed the 10 visits, a fee of 249 DKK will be charged to your account, and your membership may be temporarily suspended in case of a breach of the rules.",
        ],
        keywords: ["visits", "limit", "how many", "10"],
        related: ["how-membership-works", "glaecier-opening-hours"],
      },
      {
        id: "sauna-rules",
        q: "Are there any rules for using the sauna?",
        a: [
          "The sauna is available every day during our regular member opening hours.",
          "It is not permitted for members to use essential oils in the sauna, this is only allowed by staff or gusmasters.",
          "Be considerate of other members. It is allowed to have conversations in the sauna, but keep it at a calm level, so other members can still relax.",
          "Do not bring your phone or headset to the sauna.",
        ],
        keywords: ["oils", "talk", "phone", "quiet", "rules"],
        related: ["swimwear", "members-gus"],
      },
      {
        id: "parking",
        q: "Can I park my car at Glaecier?",
        a: [
          "No. Unfortunately, we have no option for our members to park at the pier in front of Glaecier. The nearest public parking option is just a few minutes’ walk away – located at the entrance to Refshaleøen.",
        ],
        keywords: ["car", "park", "parking", "bike"],
        related: ["glaecier-opening-hours"],
      },
      {
        id: "photos",
        q: "Can I take pictures at Glaecier?",
        a: [
          "Yes, you are allowed to take pictures at Glaecier and we love it when you tag Glaecier on your social media.",
          "However, we kindly request that you are considerate of other members, especially as some members may be in swimwear. Just like in all other public spaces, there are specific rules for taking and sharing pictures of other people. Therefore, ALWAYS ensure that you have obtained consent from individuals if your pictures include other guests, before you share any photos on social media.",
        ],
        keywords: ["camera", "pictures", "photo", "instagram", "phone", "social"],
        related: ["swimwear", "sauna-rules"],
      },
    ],
  },
  {
    id: "events",
    title: "Events",
    items: [
      {
        id: "book-an-event",
        q: "Can I book Glaecier for an event?",
        a: [
          "We welcome the opportunity to host your special events at Glaecier! While events are not a frequent occurrence, we do accommodate bookings, with Thursday evenings after 5 PM being the ideal time. Occasionally, we may consider other time slots for larger events that require exclusive use of the club.",
          "Please note however, that **Glaecier does not host Polterabends**.",
          "If you’re interested in hosting an event at Glaecier, please reach out to us at community@glaecier.com. We’d love to chat and discuss the details with you!",
        ],
        keywords: ["private hire", "rent", "corporate", "party", "event", "polterabend", "thursday"],
        related: ["member-benefits"],
        action: "contact",
      },
    ],
  },
  {
    id: "staff",
    title: "Staff contact and reception hours",
    items: [
      {
        id: "meet-staff",
        q: "Is there a possibility to meet a member of staff?",
        a: [
          "In general, we aim to maintain Glaecier a member-driven community. Consequently, we do not have a staff member present at all times. However, we do have reception hours every Tuesday from 3 PM to 5 PM, during which you can seek assistance or ask any questions you may have from our staff member.",
        ],
        keywords: ["reception", "contact", "staff", "help"],
        related: ["email-replies", "lost-wristband"],
      },
      {
        id: "email-replies",
        q: "Do you answer the e-mail every day?",
        a: ["No, we have limited office hours and only reply emails on selected days. Therefore if you need a quick answer, take a look at our FAQ’s, that cover most questions."],
        keywords: ["contact", "email", "response", "reply"],
        related: ["meet-staff"],
      },
    ],
  },
];

/** For Glaecier, not visitors: what in each answer is unconfirmed or conflicts with another source (never rendered). */
export const faqReview: Record<string, string[]> = {
  "glaecier-opening-hours": [
    "Hours are the live opening-hours API (single source). glaecier.com still lists 6 AM.",
    "The fixed Tuesday (Open Gus) and Thursday (maintenance) notes were removed – confirm whether they should return.",
  ],
  "membership-price": [
    "Current prices: glaecier.com. 2027 prices: booking-app sign-up as shown on /signup/ (client, 2026-11-30).",
    "Confirm the 2027 student rule ('18–24 and students') and that today's prices apply until 31 December 2026.",
  ],
  "what-is-open-gus": ["Fixed times replaced by the live calendar.", "Confirm 'three sauna rounds of about 12 minutes' – the calendar also has one-hour sessions."],
  "open-gus-for-members": ["Member price 99 DKK: unconfirmed."],
  "open-gus-cancellation": ["24-hour email cancellation and refund rule: unconfirmed now that booking and payment run in book.glaecier.com."],
  "members-gus": ["2-hour cancellation and 199 DKK no-show / late fee: unconfirmed."],
  "waiting-list-cancellation": ["2-hour cancellation deadline: unconfirmed."],
  "bring-a-friend-member": ["Family Monday (last Monday, 14:00–16:30, age 12+) and Open Gus member price 99 DKK: unconfirmed."],
  "how-bring-a-friend-works": ["No Bring a Friend on Tuesdays after 18:30 and Thursdays after 17:00: unconfirmed."],
  "bring-a-friend-price": ["249 / 349 DKK and the peak hours match glaecier.com/baf (re-read 2026-12-17) and this site's approved Bring a Friend page; not yet confirmed by Glaecier for this answer."],
  "bring-a-family-member": ["Last Monday 14:00–16:30, age 12+: unconfirmed."],
  "lost-and-found": ["Reception hours 'Tuesdays 15:00–19:00' conflict with 'Tuesday 3–5 PM' in meet-staff and lost-wristband."],
  "meet-staff": ["Reception hours 'Tuesday 3–5 PM' conflict with 'Tuesdays 15:00–19:00' in lost-and-found."],
  "lost-wristband": ["Reception 'Tuesdays 3–5 PM' conflicts with lost-and-found. (300 DKK fee verified – see faqVerified.)"],
  "member-terms": ["The terms page (§12) refers to a privacy policy that doesn't exist; §9 names DIBS for card payments."],
  havnegade: ["Not on the official FAQ: written from this site's approved copy. Confirm 'early 2027'. The official form calls it a waiting list (2026-12-11)."],
};

/** Facts in an answer confirmed against an official source. Only these facts: the rest of the answer keeps its faqReview notes. */
export const faqVerified: Record<string, { fact: string; source: string; checked: string }[]> = {
  "how-membership-works": [
    {
      fact: "249 DKK per visit from and including the 11th visit in a calendar month",
      source: "membership terms (glaecier.com/glaeciers-membership-and-subscription-terms/, last updated 2026-06-23) §8",
      checked: "2026-12-17",
    },
  ],
  "visits-per-month": [
    {
      fact: "249 DKK per visit from and including the 11th visit in a calendar month",
      source: "membership terms (glaecier.com/glaeciers-membership-and-subscription-terms/, last updated 2026-06-23) §8",
      checked: "2026-12-17",
    },
  ],
  "lost-wristband": [
    {
      fact: "Replacement wristband 300 DKK",
      source: "membership terms (glaecier.com/glaeciers-membership-and-subscription-terms/, last updated 2026-06-23), Membership card/access",
      checked: "2026-12-17",
    },
  ],
};

/**
 * The concierge's short answers: 1–3 sentences per question, written from the answer above. They contain only facts
 * without open review notes – an unresolved point is phrased as "I can't confirm …" (`open`), and then the concierge
 * offers Contact. Change a summary together with its answer; scripts/check-concierge.mjs checks every number in them.
 */
export const faqSummary: Record<
  string,
  { text: string; open?: true; /** A summary of part of another answer. */ source?: string; /** A text that replaces `text` from a date (Copenhagen). */ from?: { date: string; text: string } }
> = {
  "glaecier-opening-hours": { text: "Glaecier is a members’ club, so the opening hours are for members. Not a member? Open Gus is the way to visit." },
  "lost-and-found": {
    text: "Members can check the Lost & Found basket in the lobby – it’s cleared on the last Friday of every month, and valuables are locked away. Visited as a guest or for Open Gus? Email community@glaecier.com and the team will check.",
  },
  "try-without-membership": {
    text: "Yes – Open Gus is how you visit without a membership: a guided saunagus you book online. There’s no day pass, and the days around Christmas and New Year are for members only.",
  },
  "apply-for-membership": {
    text: "Sign up for the free, non-binding lobby. Invitations are drawn at random rather than in sign-up order, and invited members attend a mandatory intro session before they start.",
  },
  "membership-students": {
    source: "membership-price",
    text: "Students currently pay 299 DKK a month: send a valid student ID after your intro session, and the education must be eligible for SU. I can’t confirm how the student price works from 2027 – our Community team can help.",
    open: true,
  },
  // Two texts by date: today's prices until the 2027 prices take effect (faqReview: confirm that date with Glaecier).
  "membership-price": {
    text: "Membership is priced by age: today it’s 299–449 DKK a month, and from 1 January 2027 it’s 299–499 DKK. There’s a one-time start-up fee of 399 DKK, a three-month binding period and one month’s notice; the membership page lists every age group.",
    from: {
      date: "2027-01-01",
      text: "Membership is priced by age, from 299 to 499 DKK a month, with a one-time start-up fee of 399 DKK. There’s a three-month binding period and one month’s notice; the membership page lists every age group.",
    },
  },
  havnegade: {
    text: "Havnegade is our upcoming location on the water in central Copenhagen, opening in 2027 – the address and date will follow. Joining the waitlist is free and non-binding, and prices haven’t been published yet.",
  },
  "what-is-open-gus": {
    text: "Open Gus is a guided saunagus for non-members: three sauna rounds with a gusmaster, cooling dips in the pool and light refreshments, for 399 DKK. The live calendar shows the current dates, session lengths and free seats.",
  },
  "open-gus-for-members": {
    text: "Yes – members book a member spot for Open Gus in the Glaecier app, and a friend without membership books a regular ticket on the website. I can’t confirm the current member price; the app or our Community team can tell you.",
    open: true,
  },
  "open-gus-cancellation": { text: "I can’t confirm the current cancellation and refund conditions for Open Gus. Our Community team can help you with the latest information.", open: true },
  "how-membership-works": {
    text: "Members can visit up to 10 times a month – gus sessions, events and simply using the sauna all count. From the 11th visit in a calendar month, each visit costs 249 DKK. Members Gus is booked in the app, and during a gus you haven’t booked the facilities are reserved for those taking part.",
  },
  "friend-membership": { text: "There’s no way to speed it up – invitations from the lobby are entirely random, so your friend simply waits for theirs." },
  "waiting-list-cancellation": {
    text: "If you’re moved from the waiting list to a confirmed spot, it’s up to you to cancel if you can’t make it. I can’t confirm the exact cancellation deadline – the app or our Community team can tell you.",
    open: true,
  },
  "bring-a-friend-member": {
    text: "Yes – members can bring up to two friends at a time during member opening hours, with a Bring a Friend ticket bought in the Glaecier app once you’re there. Guests can’t join Members Gus.",
  },
  "forgotten-wristband-gate": { text: "No – everyone must scan their own wristband. Letting someone in behind you can lead to a one-month suspension or expulsion." },
  "members-gus": {
    text: "Members Gus are free sessions for members, led by fellow members who volunteer as gusmasters. Book your spot in the Glaecier app – joining without a booking can lead to a one-month suspension. I can’t confirm the current cancellation and no-show rules; the app or our Community team can help.",
    open: true,
  },
  "gus-check-in": {
    text: "You can check in up to one hour before your gus. Arrive earlier if you like, but scan your wristband at the gate before the session starts – that doesn’t count as an extra visit.",
  },
  "member-benefits": {
    text: "Yes – members are invited to regular activities and occasional Thursday events with guest brands and creators, included in the membership, plus discounts at local shops and through brand collaborations.",
  },
  "monthly-charge": {
    text: "The membership is paid in advance on the first of each month, so new members usually pay for the rest of their first month and the next one together. Purchases such as Bring a Friend tickets are added to the monthly charge.",
  },
  "pause-membership": { text: "It isn’t possible to pause a Glaecier membership." },
  "cancel-membership": {
    text: "Email community@glaecier.com to cancel. The notice period is one month, effective from the first of the month, and a new membership has a three-month binding period.",
  },
  "member-terms": { text: "Yes – all members are bound by Glaecier’s membership and subscription terms, which you can read in full on glaecier.com." },
  "what-is-bring-a-friend": { text: "Bring a Friend lets members share Glaecier with friends – up to two at a time during member opening hours, with a ticket bought in the app." },
  "how-bring-a-friend-works": {
    text: "Once you’re at Glaecier together, buy your friend’s ticket in the Glaecier app and scan the QR code to print a temporary wristband. You can stay for up to two hours, with up to two friends at a time. I can’t confirm the current evening restrictions – the app or our Community team can tell you.",
    open: true,
  },
  "bring-a-friend-price": {
    text: "A Bring a Friend ticket is 249 DKK off-peak and 349 DKK at peak times (Monday–Friday 7–9 AM and 5–8 PM, weekends 9–11 AM and 6–8 PM), billed to your Glaecier account.",
  },
  "bring-a-family-member": { text: "Glaecier is for guests aged 18 and over. I can’t confirm any exceptions for younger guests at the moment – our Community team can help.", open: true },
  "using-your-wristband": {
    text: "Your wristband is personal and works as your access card: wear it at all times and scan it every time you enter and leave, even if the gate is open. If it doesn’t work or you’ve forgotten it, you can’t enter – email community@glaecier.com or fetch it.",
  },
  "without-wristband": { text: "No – you must always wear your Glaecier wristband at the club. If you’ve forgotten it, you can’t enter: go back for it, or email community@glaecier.com." },
  "lost-wristband": { text: "Email community@glaecier.com to request a replacement. The team arranges how you collect it, and 300 DKK is charged to your account." },
  "lending-wristband": { text: "No – your wristband is strictly personal. Lending it to anyone leads to a permanent ban and the end of your membership." },
  swimwear: { text: "In the sauna, wear swimwear bottoms and sit on a towel. In the pool, swimwear is up to you – just cover up when you move around the club." },
  "visits-per-month": { text: "Up to 10 visits a month – every visit counts, whether it’s a gus, an event or just the sauna. From the 11th visit in a calendar month, each visit costs 249 DKK." },
  "sauna-rules": { text: "The sauna is open during member hours. Keep conversation calm, leave your phone and headphones outside, and only staff or gusmasters may use essential oils." },
  parking: { text: "There’s no parking at the pier. The nearest public parking is a few minutes’ walk away, at the entrance to Refshaleøen." },
  photos: { text: "Yes – and do tag Glaecier. Please be considerate, as people may be in swimwear, and always get consent before sharing photos that include other guests." },
  "book-an-event": {
    text: "Now and then, yes – Thursday evenings after 5 PM work best, and larger events can sometimes use other times. Glaecier doesn’t host polterabends. Email community@glaecier.com to talk it through.",
  },
  "meet-staff": { text: "Glaecier is member-driven, so staff aren’t always on site. I can’t confirm the current reception hours – email community@glaecier.com and the team will help.", open: true },
  "email-replies": { text: "The team answers email on selected days rather than every day, so the FAQ is the quickest place for an answer." },
};
