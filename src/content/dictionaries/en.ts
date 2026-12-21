// English copy – translation of da.ts. Same source markers apply (see da.ts and docs/content-audit.md).
import type { Dictionary } from "./da";

export const en: Dictionary = {
  meta: {
    title: "Glaecier – Sauna and community on the water in Copenhagen",
    description:
      "Glaecier is a floating sauna community in Copenhagen with a panorama sauna and a floating pool of filtered water. Members’ club at Refshaleøen – Havnegade coming soon.",
  },
  prototype: {
    banner: "Preview of the new website – booking runs in Glaecier’s booking system, member login on Flexybox.",
    bannerShort: "Preview · login via Flexybox",
  },
  nav: {
    label: "Main menu",
    skip: "Skip to content",
    menu: "Menu",
    homeLabel: "Home",
    close: "Close menu",
    book: "Book",
    // Flexybox member login (links.memberLogin). English on both languages, like the other menu labels.
    login: "Log in",
    home: "Glaecier – home",
    newTab: "(opens in a new tab)",
    bookingDialog: {
      title: "Book Open Gus",
      close: "Close booking",
      signup: {
        close: "Close sign-up",
        frameTitle: "Glaecier sign-up form",
        loading: "Loading the sign-up…",
        slow: "The sign-up is taking longer than usual. You can also open it in a new window below.",
        failedTitle: "The sign-up can't be reached right now",
        failedBody: "Check your connection and try again, or open the sign-up in a new window.",
        note: "Sign-up runs on Glaecier's official booking system.",
        open: "Open the sign-up in a new window",
      },
    },
    language: { label: "Language", current: "EN", switchTo: "Dansk" },
    items: [
      { id: "book", label: "Book a Sauna Session", children: [] },
      {
        id: "membership",
        label: "Membership",
        children: [
          { id: "refshaleoen", label: "Refshaleøen – membership lobby" },
          { id: "havnegade", label: "Join the Havnegade waitlist" },
          { id: "bring-a-friend", label: "Bring a Friend" },
        ],
      },
      { id: "visit", label: "Visit & Directions", children: [] },
      {
        id: "private-corporate",
        label: "Private & Corporate Hire",
        children: [
          { id: "private-hire", label: "Private Hire" },
          { id: "corporate-events", label: "Corporate Events" },
          { id: "brand-activations", label: "Brand Activations" },
        ],
      },
      { id: "gift-card", label: "Gift Cards", children: [] },
      { id: "faq", label: "FAQ", children: [] },
    ],
    contact: { address: "Address", city: "1432 Copenhagen", email: "Email", instagram: "Instagram" },
  },
  hero: {
    line: "Sauna and bathing on the water in Copenhagen",
    tagline: "Calm sauna experiences on the water in Copenhagen – with a focus on wellbeing, health and community.",
    primary: "Membership",
    secondary: "Book a sauna session",
    video: {
      place: "Copenhagen",
      // Client copy, 2026-12-11.
      positioning: "Floating sauna and pool on Copenhagen’s harbour.",
      book: "Book a guided sauna session",
      noMembership: "No membership needed",
      membership: "Explore membership",
      pool: "Cool off in our floating pool, filled with filtered water.",
      scroll: "Scroll to explore",
    },
    switcher: { label: "Hero variant (development only)", a: "A · Golden hour", b: "B · Nordic architecture", video: "Video" },
  },
  quicklinks: {
    label: "Shortcuts",
    title: "Glaecier",
    subtitle: "Sauna and community – in the heart of Copenhagen",
    body: "Glaecier is a floating sauna community in Copenhagen, where calm, health and community meet all year round. A place on the water where you can step away from the pace of the city and find presence in the middle of it all. The facility is designed as a modern houseboat with a panorama sauna, changing rooms and quiet lounges, plus a floating pool of clean, filtered water. Here you move between heat and cold in a simple, sensory experience.",
    previous: "Previous",
    next: "Next",
    // A first visit in three lines: who each way in is for (client UX review, 2026-12-16). Facts as on /book/, /signup/
    // and /bring-a-friend/: 399 DKK (live calendar), up to 10 visits a month, lobby by random invitation, 249 DKK per guest.
    ways: {
      heading: "Three ways to visit",
      items: [
        { id: "open-gus", name: "Open Gus", who: "No membership needed", body: "A guided sauna session with dips in the floating pool – 399 DKK per session.", cta: "Book a session" },
        {
          id: "membership",
          name: "Membership",
          who: "Regular access",
          body: "Come when it suits you – up to 10 visits a month, on the membership terms. Join the free lobby; invitations are drawn at random.",
          cta: "Explore membership",
        },
        { id: "bring-a-friend", name: "Bring a Friend", who: "For members’ guests", body: "Members can bring up to two friends, from 249 DKK per guest.", cta: "How it works" },
      ],
    },
    cards: {
      refshaleoen: { tag: "Membership · Refshaleøen", title: "Membership", body: "Join the membership lobby at Refshaleøen. It's free and without obligation.", cta: "Join the lobby" },
      havnegade: { tag: "Opening 2027 · Waitlist", title: "Havnegade", body: "Join the Havnegade waitlist without obligation and be among the first to hear when membership opens.", cta: "Join the Havnegade waitlist" },
      book: { tag: "Open Gus · 399 DKK", title: "Book a sauna session", body: "Open Gus is for everyone – no membership needed. A guided sauna gus with three rounds for 399 DKK.", cta: "Book" },
      baf: { tag: "For members", title: "Bring a Friend", body: "As a member you can bring up to two friends – from 249 DKK per guest, bought in the app.", cta: "Read more" },
      hire: { tag: "Private & Corporate", title: "Private Hire", body: "Host your event at Glaecier. Thursday evenings are the ideal time.", cta: "Read more" },
    },
  },
  // Happenings section on the homepage (client, 2026-11-24). English on both languages. The events are in happenings.ts.
  happenings: {
    eyebrow: "Happenings",
    heading: "Upcoming at Glaecier",
    lead: "Guided gus, rituals and gatherings on the water. Book your spot by email and we’ll confirm it.",
    note: "Here you’ll find all our upcoming events – sign up before they’re fully booked.",
    label: "Upcoming events",
    previous: "Previous",
    next: "Next",
    readMore: "Read more",
    book: "Book by email",
    soldOut: "Sold out",
    nextOne: "Hear about the next one",
    interest: "Register interest by email",
    emailNote: "Opens an email to community@glaecier.com",
  },
  intro: {
    eyebrow: "Glaecier · Refshaleøen",
    statement: "Heat, cold and the harbour – in the middle of Copenhagen.",
    body: "A floating sauna community with a panorama sauna and a floating pool of filtered water – a calm place to step away from the pace of the city.",
    details: [
      "Glaecier is a floating sauna community in Copenhagen, where calm, health and community meet all year round. A place on the water to step away from the pace of the city and be present in the middle of it all.",
      "The panorama sauna opens onto the harbour, and outside lies a floating pool of clean, filtered water. Here you move between heat and cold in a simple, sensory experience.",
    ],
  },
  facilities: {
    eyebrow: "The place",
    heading: "A modern houseboat in the harbour",
    items: [
      { title: "The panorama sauna", body: "Heat with a view across the water." },
      { title: "The floating pool", body: "Clean, filtered water – a natural transition from heat to cold." },
      { title: "Deck and lounge", body: "Pool deck, lounge and a cup of coffee." },
    ],
    details: {
      sauna: "The sauna opens onto the harbour, so the view across the water comes with you into the heat.",
      pool: "Clean, filtered water makes a safe and natural transition from heat to cold.",
      lounge: "Unwind on the pool deck or in the lounge with a cup of coffee. Changing rooms and quiet spaces are part of it.",
    },
  },
  experiences: {
    eyebrow: "Experiences",
    heading: "Heat, scent and steam",
    lead: "Water and essential oils over hot stones, three rounds in the sauna and a dip in the pool in between.",
    featured: [
      { title: "Open Gus", access: "Bookable by everyone", meta: "Tuesdays and Saturdays · three rounds with a gusmaster", action: "Book Open Gus" },
      { title: "Member Gus", access: "Members only", meta: "By members, for members · booked in the app", action: "About membership" },
      { title: "Special experiences", access: "Upcoming", meta: "Member events and courses – details to follow", action: "" },
    ],
    cta: "Book a sauna session",
    details: {
      intro:
        "A gus is a sauna ritual in which water infused with essential oils is poured over the hot stones. Steam fills the room, and a gusmaster guides you through three rounds, cooling off in the pool in between.",
      items: [
        {
          title: "Open Gus",
          meta: "For non-members · Tuesdays and Saturdays – see the calendar for times",
          body: "Experience Glaecier without a membership: three sauna rounds of around 12 minutes, dips in the pool and light refreshments.",
        },
        {
          title: "Member Gus",
          meta: "For members · Monday, Wednesday, Thursday, Friday and Sunday · booked in the app",
          body: "Created by members, for members. Our gusmasters are volunteers from the community, and every session has its own energy.",
        },
        {
          title: "Gusmaster course",
          meta: "Upcoming · details to follow",
          body: "For the first time, Glaecier is opening a course in gus – the craft behind the heat, and how to create an experience people remember.",
        },
        { title: "Member events", meta: "For members", body: "As a member, you can join the community’s gatherings throughout the year." },
      ],
    },
  },
  membership: {
    eyebrow: "Membership",
    heading: "A community on the water",
    // Told as a story of what membership gives (client, 2026-11-26). VERIFIED on glaecier.com: 10 visits a month,
    // Members Gus Mon, Wed, Thu, Fri & Sun (client, 2026-12-11), member events, Open Gus at 99 DKK for members, up to two friends (BAF), discounts at
    // local shops, community across age, background and life situation; prices from 299 DKK, start-up 399, 3 months.
    story: [
      "Membership of Glaecier is a place of your own on the water. Come whenever it suits you – up to 10 visits a month – and move between the heat of the panorama sauna and the floating pool at your own pace.",
      "As a member you have access to events and experiences you won’t find anywhere else: Members Gus every Monday, Wednesday, Thursday, Friday and Sunday, member events, Open Gus at the member price of 99 DKK, and the chance to bring up to two friends.",
      "And you become part of a community where people meet across age, background and life situation – with exclusive discounts at local shops along the way.",
    ],
    priceLine: "Priced by age – from 299 DKK a month · Start-up fee 399 DKK · 3-month binding period",
    cta: "Join the membership lobby",
    ctaNote: "Free to register. Membership is by invitation.",
    havnegadeLink: "Join the Havnegade waitlist",
    bafLink: "Bring a Friend – how members bring a guest",
    paths: [
      {
        label: "Refshaleøen",
        title: "The membership lobby",
        body: "Free and non-binding. Invitations are drawn at random – it is not a waiting list.",
        cta: "Join the lobby",
      },
      {
        label: "Havnegade · opening 2027",
        title: "The waitlist",
        body: "Join the waitlist without obligation and be among the first to hear when membership opens.",
        cta: "Join the Havnegade waitlist",
      },
    ],
    price: "Priced by age, from 299 DKK/month",
    details: {
      intro:
        "Glaecier is a private members’ club. As a member you come when it suits you – up to 10 visits a month, including gus and member events.",
      lobby:
        "Joining the lobby is free and non-binding. Invitations are sent out at random to keep the community diverse – it is not a waiting list, and when you signed up makes no difference. Invited members attend a mandatory introduction before their membership starts.",
      havnegade:
        "Join the Havnegade waitlist without obligation and be among the first to hear when membership opens.",
      facts: ["Up to 10 visits a month", "Priced by age – from 299 DKK/month", "Start-up fee 399 DKK · 3-month binding period"],
    },
  },
  locations: {
    eyebrow: "Locations",
    heading: "Refshaleøen – and soon Havnegade",
    refshaleoen: {
      name: "Refshaleøen",
      status: "Open",
      body: "At the end of the pier opposite La Banchina – surrounded by water, with a view across the city.",
    },
    havnegade: {
      name: "Havnegade",
      status: "Upcoming · expected to open early 2027 – to be confirmed",
      body: "Directly on the water in the heart of Copenhagen. Address and opening date to be confirmed.",
    },
    // Short lines under the photo tiles (client, 2026-11-24). VERIFIED: address and "i starten af 2027" on glaecier.com.
    tiles: { refshaleoen: "Open · Refshalevej 143", havnegade: "Opening early 2027" },
    actions: { membership: "Membership at Refshaleøen", preregister: "Join the Havnegade waitlist" },
    // Visit & Directions (#visit). VERIFIED (glaecier.com): Refshalevej 143, at the end of the pier opposite La Banchina.
    visit: {
      eyebrow: "Visit & Directions",
      heading: "At the end of the pier",
      name: "Glaecier Refshaleøen",
      landmark: "At the end of the pier opposite La Banchina – surrounded by water, with a view across the city.",
      directions: "Get directions",
      sessions: "See Open Gus times",
      hours: "Members’ opening hours",
    },
    hoursLink: "Opening hours",
    hoursLabel: "Members’ opening hours",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    hoursNote: "Tuesday evenings are reserved for Open Gus.",
    details: {
      refshaleoen: "Our first club sits at the end of the pier opposite La Banchina, surrounded by water with a view across Copenhagen.",
      havnegade:
        "Directly on the water in the heart of Copenhagen. Visits are registered through an app. Address, opening date and facilities will be confirmed later.",
    },
  },
  hire: {
    eyebrow: "Private & Corporate",
    heading: "Gather your people on the water",
    lead: "For selected occasions, we open Glaecier to private groups, companies and brands. Thursday evenings are the natural choice.",
    items: [
      { id: "private-hire", audience: "For private groups", title: "Private Hire", body: "Sauna and bathing for your own guests – at Glaecier’s calm pace." },
      { id: "corporate-events", audience: "For companies", title: "Corporate Events", body: "Heat, cold and time together by the harbour – a calm alternative to the meeting room." },
      { id: "brand-activations", audience: "For brands", title: "Brand Activations", body: "Partnerships with brands that share our values of calm, health and community." },
    ],
    cta: "Enquire about private hire",
    details: {
      intro:
        "Events are not an everyday occurrence at Glaecier, but we welcome enquiries. Thursday evenings after 17:00 are the ideal time, and larger events can arrange exclusive use of the club.",
      privateHire: "Gather your own people around sauna and bathing. Glaecier is a quiet place, so we do not host stag or hen parties.",
    },
  },
  philosophy: {
    eyebrow: "Our story",
    statement: "A bathing house for today – in a tradition more than 250 years old.",
    body: "Copenhageners have bathed in the harbour for more than 250 years. We continue that tradition – calm, inclusive and in dialogue with our neighbours.",
    details: [
      "For more than 250 years, Copenhagen has had bathing houses along its harbour – from the first wooden bathhouses at Langebro and Rysensteen to the later public baths. Glaecier continues that tradition in a contemporary form.",
      "People meet here across age, background and circumstance – to be together or on their own. Through partnerships with NGOs and minority groups, we work to make the experience accessible to more people.",
      "Glaecier is a quiet place. Sauna and bathing are calm activities, and we develop the site in dialogue with our neighbours.",
    ],
  },
  book: {
    meta: {
      title: "Book a guided sauna session – Glaecier",
      description: "Open Gus is open to everyone – no membership needed. A guided saunagus with three rounds, dips in the pool and light refreshments at Refshaleøen.",
    },
    eyebrow: "Open Gus · Refshaleøen",
    title: "Book a guided sauna session",
    intro: "Open Gus is a guided sauna session with cooling dips in our floating pool. Open to everyone – no membership needed.",
    primary: "See available sessions",
    secondary: "What to expect",
    sessions: {
      heading: "Available sessions",
      // VERIFIED in the live calendar (book.glaecier.com, viewed 2026-12-11): 399 DKK on every session sampled (Tuesday,
      // Saturday and holiday sessions); sessions last 60 or 90 minutes; Tuesday evenings plus Saturdays and extra dates.
      // VERIFIED in the live calendar (book.glaecier.com, viewed 2026-12-11): 399 DKK on every session sampled.
      // The booking app sends no "ready" signal (checked 2026-12-11), so the frame can only say this up front.
      loadingHint: "The times can take a moment to load.",
      keyFacts: ["No membership needed", "399 DKK per session", "Refshaleøen · Refshalevej 143"],
      booking: {
        frameTitle: "Glaecier booking calendar",
        loading: "Loading the calendar…",
        slow: "The calendar is taking longer than usual. You can also open the official Glaecier booking calendar in a new window.",
        failedTitle: "The calendar can't be reached right now",
        failedBody: "Check your connection and try again, or open the official Glaecier booking calendar in a new window.",
        retry: "Try again",
        note: "Booking and payment run on Glaecier's official booking system.",
        // Shown once the app has moved the frame on to checkout. Progress can't be carried into a new window.
        checkoutNote: "Payment opens here. If it doesn't appear, open the booking in a new window and choose your session again.",
        open: "Open the official Glaecier booking calendar",
      },
    },
    expect: {
      eyebrow: "What to expect",
      heading: "Heat, cold and calm",
      items: [
        { title: "The heat", body: "The gusmaster pours water infused with essential oils over the hot stones and guides you through three rounds of about 12 minutes in the panorama sauna." },
        { title: "The cold", body: "Between rounds you dip into the floating pool of clean, filtered water." },
        { title: "The calm", body: "Afterwards there are light refreshments and time to land by the water." },
      ],
    },
    practical: {
      eyebrow: "Practical",
      heading: "Before you come",
      items: [
        { label: "Where", value: "Refshalevej 143, 1432 Copenhagen", note: "At the end of the pier, opposite La Banchina." },
        { label: "When", value: "Open Gus runs on Tuesdays and Saturdays.", note: "See the calendar for session times and additional dates." },
        { label: "Who", value: "Everyone – no membership needed" },
        { label: "Price", value: "399 DKK per session, paid online when you book" },
        // VERIFIED in the live calendar, 2026-12-11: sessions last 60 or 90 minutes and show "Fully booked" when full.
        { label: "Length", value: "Check the start and end times for your chosen session" },
        { label: "Booking", value: "Pick a session to see the gusmaster and free spots, then reserve and pay in Glaecier’s booking system.", note: "“Fully booked” means no spots are left." },
        // Client, 2026-12-11: swimwear bottoms are required in the sauna.
        { label: "Good to know", value: "In the sauna, you must wear swimwear bottoms and sit on a towel." },
      ],
      faqLinks: [
        { id: "swimwear", label: "Swimwear and towels" },
        { id: "open-gus-cancellation", label: "Cancelling a booking" },
        { id: "lost-and-found", label: "Lost and found" },
      ],
      directions: "Get directions",
      faq: "All questions",
      contact: "Questions? Write to",
    },
    member: {
      heading: "Want to come more often?",
      body: "As a member you come whenever it suits you – up to 10 visits a month, including gus and member events.",
      cta: "Explore membership",
    },
  },
  signup: {
    meta: {
      title: "Become a member – Glaecier",
      description: "Join the membership lobby at Refshaleøen or the Havnegade waitlist. Free and non-binding.",
    },
    eyebrow: "Become part of Glaecier",
    title: "Choose your place. Find your calm.",
    intro: "Free to register. Membership is by invitation: you join the lobby, invitations are drawn at random, and invited members attend an introduction before they start.",
    bookOpenGus: "Book a single session",
    perks: {
      heading: "Glaecier membership",
      body: "As a member you have access to events and experiences you won’t find anywhere else – Members Gus every Monday, Wednesday, Thursday, Friday and Sunday, member events and exclusive discounts at local shops. Up to 10 visits a month on the water in Copenhagen.",
      cta: "How to join",
      baf: "Members can bring up to two friends – Bring a Friend",
    },
    refshaleoen: {
      status: "Open · Membership lobby",
      name: "Refshaleøen",
      title: "Join the membership lobby",
      body: "Our first sauna community – on the water, overlooking Copenhagen.",
      points: [
        "Signing up is free and non-binding.",
        "Invitations are sent out at random to keep the community diverse and balanced.",
        "It's not a waiting list – everyone has an equal chance, whenever they signed up.",
        "Invited members attend a mandatory introduction before their membership starts.",
      ],
      priceLine: "From 299 DKK a month by age · Start-up fee 399 DKK · 3-month binding period · Prices from 1 January 2027",
      cta: "Join the membership lobby",
      ctaNote: "Free to register. Membership is by invitation.",
    },
    havnegade: {
      status: "Opening 2027 · Waitlist",
      name: "Havnegade",
      title: "Be there from the beginning",
      body: "A new free space on the water in the heart of the city – sauna, bathing and calm.",
      points: [
        "Havnegade is an upcoming location. The opening date and details will be confirmed later.",
        "Joining the waitlist is non-binding and simply registers your interest.",
        "You'll be among the first to hear when membership opens.",
      ],
      cta: "Join the Havnegade waitlist",
    },
    prices: {
      eyebrow: "Membership at Refshaleøen",
      heading: "Priced by age",
      // New prices from 1 January 2027 (client, 2026-11-30, from the booking app sign-up). glaecier.com still showed
      // 299 / 349 / 449 that day.
      validFrom: "Prices from 1 January 2027",
      tiers: [
        { who: "18–24 years & students", price: "299" },
        { who: "25–29 years", price: "399" },
        { who: "30–65 years", price: "499" },
        { who: "65+ years", price: "399" },
      ],
      unit: "DKK / month",
      includes: "Up to 10 visits a month, including gus and member events.",
      terms: ["Start-up fee 399 DKK", "Initial binding period of three months", "One month's notice, effective from the 1st of the month"],
      termsLink: "Membership and subscription terms",
      havnegade: "Prices for Havnegade have not been published yet.",
    },
    steps: {
      eyebrow: "How to become a member",
      heading: "Three calm steps",
      items: [
        { title: "Join the lobby", body: "Free and non-binding – in Glaecier's official booking system." },
        { title: "Invitations are drawn at random", body: "Everyone in the lobby has an equal chance – at any time." },
        { title: "An introduction, and you're in", body: "Invited members attend a mandatory introduction before their membership starts." },
      ],
    },
    privacy: "You sign up in Glaecier's official booking system (book.glaecier.com), which opens in a window on this page. This page stores no information.",
    gus: { heading: "Want to experience Glaecier without being a member?", cta: "Book a single session" },
  },
  // About page (/about/), built like Villa Copenhagen's About page with Glaecier's own facts (client, 2026-11-24). English on
  // both languages. VERIFIED against glaecier.com on 2026-11-24 (homepage: concept, "ro, sundhed og fællesskab",
  // "Fællesskab & inklusion", "Historiske københavn", "Hensyn til naboer", Havnegade early 2027); phrasing condensed.
  about: {
    meta: {
      title: "About – Glaecier",
      description: "A floating sauna community in Copenhagen, where calm, health and community meet all year round – in a bathing tradition more than 250 years old.",
    },
    eyebrow: "About",
    title: "A floating sauna community",
    intro: {
      heading: "A place on the water",
      body: "Glaecier is a floating sauna community in Copenhagen, where calm, health and community meet all year round. It is designed as a modern houseboat with a panorama sauna, changing rooms and quiet lounges, plus a floating pool of clean, filtered water. Glaecier started on Refshaleøen, at the end of the pier on Refshalevej 143 – and opens in Havnegade, in the heart of Copenhagen, in early 2027.",
      cta: "Book a sauna session",
    },
    values: {
      heading: "Our values",
      lead: "Calm sauna experiences on the water in Copenhagen – with a focus on wellbeing, health and community.",
      items: [
        { title: "Calm", body: "Glaecier is a quiet place, focused on calm and presence. A place on the water where you can step away from the pace of the city and find presence in the middle of it all." },
        { title: "Health", body: "Here you move between heat and cold in a simple, sensory experience: the panorama sauna, then a dip in the floating pool – a safe and natural transition from heat to cold." },
        { title: "Community", body: "People meet across age, background and life situation – to be together or on their own. There is room for everyone." },
      ],
    },
    history: {
      heading: "A bathing tradition more than 250 years old",
      body: "Copenhagen has had bathing houses along the harbour for more than 250 years – from the first wooden bathhouses at Langebro and Rysensteen to the later public baths. Glaecier builds on that tradition in a contemporary way.",
    },
    experience: {
      heading: "Heat, cold and the harbour",
      body: "The panorama sauna opens onto the harbour, and outside lies the floating pool. In a guided gus, aromatic steam with essential oils fills the sauna over three rounds, each followed by a dip in the pool. Open Gus is for everyone – no membership needed.",
      cta: "Book a sauna session",
    },
    community: {
      heading: "Community & inclusion",
      body: "Glaecier is a community where people meet across age, background and life situation. We work actively to make the experience accessible to more people through collaborations with NGOs and minority groups. And we are good neighbours: Glaecier is a quiet place, developed in dialogue with the people around us – there are no parties or noisy events.",
      quote: "You meet people in a different way here – the sauna creates a quiet, shared experience that makes it easy just to be.",
      quoteBy: "Sofie, member",
      cta: "Explore membership",
    },
  },
  // Cookie policy (/cookie-policy/), client request 2026-11-24. Describes what this website actually does (checked in the
  // code on 2026-11-24: no cookies, no analytics or tracking, fonts served from the site itself). English on both languages.
  cookiesPage: {
    meta: { title: "Cookie policy – Glaecier", description: "How this website uses cookies: it sets none of its own, and has no analytics or tracking." },
    eyebrow: "Cookie policy",
    title: "Cookie policy",
    updated: "Last updated 24 November 2026",
    sections: [
      {
        heading: "Cookies on this website",
        body: "This website does not set any cookies of its own. It uses no analytics, advertising or tracking tools, and it does not store anything in your browser. Fonts and images are served from this website itself.",
      },
      {
        heading: "Booking and payment",
        body: "When you open the booking or a sign-up form, Glaecier’s booking system (book.glaecier.com) is shown inside this website. It is a separate service with its own terms, and it may use cookies of its own – for example to keep you signed in or to complete a payment.",
      },
      {
        heading: "Links to other websites",
        body: "Directions, Instagram and the membership terms open on other websites (Google Maps, Instagram and glaecier.com). Their own cookie rules apply there.",
      },
      {
        heading: "Questions",
        body: "If you have questions about cookies or your data, write to community@glaecier.com.",
      },
    ],
  },
  // Gift cards (client, 2026-11-24): banner above the footer on every page and the /gift-card/ page. English on both
  // languages. Open Gus price VERIFIED (glaecier.com: 399 kr; Tuesday evenings and Saturdays on /gus). glaecier.com sells
  // no gift cards online, so they are ordered by email to community@glaecier.com. Client (2026-11-24): any number of
  // tickets, each used individually, for Open Gus on Tuesdays or Saturdays.
  giftCard: {
    meta: {
      title: "Gift cards – Glaecier",
      description: "Give a warm gift: an Open Gus at Glaecier, a guided sauna gus on the water in Copenhagen. 399 DKK.",
    },
    banner: { heading: "Gift card", body: "Buy someone a warm gift – Open Gus tickets for Tuesdays or Saturdays.", cta: "Buy a warm gift", label: "Gift cards" },
    title: "Buy someone a warm gift",
    lead: "A thoughtful moment of heat on the water in Copenhagen.",
    product: {
      tag: "Open Gus",
      title: "Open Gus gift tickets",
      body: "Give the heat of a guided saunagus: three rounds in the panorama sauna, a dip in the floating pool and time to land. Our Open Gus sessions are held on Tuesdays and Saturdays.",
      points: [
        "For Open Gus on Tuesdays or Saturdays",
        "Buy as many tickets as you like",
        "Each ticket is used on its own – give them to different people or use them on different days",
      ],
      price: "399 DKK",
      per: "per ticket",
    },
    buy: "Buy tickets by email",
    emailNote: "Opens an email to community@glaecier.com",
  },
  // Footer, Villa Copenhagen-style without partner logos (client, 2026-11-20). English on both languages.
  // FAQ page (/faq/). The questions and answers themselves are in src/content/faq.ts (from the official FAQ).
  faq: {
    meta: {
      title: "FAQ – Glaecier",
      description: "Answers about membership, Open Gus, wristbands, Bring a Friend and visiting Glaecier on Refshaleøen.",
    },
    eyebrow: "Questions and answers",
    title: "Frequently asked questions",
    intro: "Membership, Open Gus, wristbands and time on the water — answered in one place.",
    search: {
      label: "Search the FAQ",
      placeholder: "Search, e.g. wristband",
      clear: "Clear search",
      results: "{n} answers",
      one: "1 answer",
      try: "Try",
      suggestions: ["Opening hours", "Membership price", "Open Gus", "Cancellation", "Wristband", "Bring a Friend"],
      emptyTitle: "No answers for “{q}”",
      emptyBody: "Try another word or one of the suggestions above – or ask our community team, who are happy to help.",
    },
    popular: "Popular questions",
    topics: "Topics",
    related: "Related questions",
    copy: "Copy link",
    copied: "Link copied",
    copyFailed: "The link is now in the address bar",
    actions: { book: "Book a sauna session", lobby: "Join the lobby", havnegade: "Join the Havnegade waitlist", contact: "Contact Community" },
    // Closing section (client copy, 2026-12-01).
    help: {
      heading: "Still have questions? We’re here to help.",
      body: "Can’t find what you’re looking for? Our community team is here to help.",
      cta: "Contact Community",
    },
  },
  // Bring a Friend page (/bring-a-friend/). VERIFIED against glaecier.com/baf (page last changed 2025-08-07, read
  // 2026-12-02): the steps, the sign by the scanner, billing to the member's account, two guests, two hours, the
  // wristband, the house rules incl. hilsepligt, no guests at Members Gus, 249 / 349 DKK and the peak hours, Open Gus
  // booking for members (app, 99 DKK) and friends (website, 399 DKK), and the wristband-printer instructions.
  baf: {
    meta: {
      title: "Bring a Friend – Glaecier",
      description: "Share Glaecier with a friend: how members bring a guest, the prices for peak and off-peak hours, and the essentials.",
    },
    eyebrow: "For members",
    title: "Bring a Friend.",
    subheading: "Some moments are better shared.", // client copy, 2026-12-02
    intro: "Invite someone into your sanctuary on the water.", // client copy, 2026-12-02
    heroCta: "How it works",
    // Hero summary. VERIFIED against glaecier.com/baf (page dated 2025-08-07): 249 / 349 DKK, up to two hours, up to two friends.
    hero: {
      facts: [
        { label: "Guest price", value: "From 249 DKK" },
        { label: "Per visit", value: "Up to 2 hours" },
        { label: "At a time", value: "Max. 2 friends" },
      ],
      factsNote: "During regular member hours · 349 DKK at peak times",
      stepsLabel: "In three steps",
      steps: ["Arrive at Glaecier together", "Buy the guest ticket in the Glaecier app", "Enjoy up to two hours together"],
    },
    steps: {
      eyebrow: "How it works",
      heading: "Three simple steps",
      items: [
        { title: "Arrive together", body: "Come to Glaecier with your friend. You need to be there yourself and escort your friend in before you buy the ticket." },
        {
          title: "Purchase your guest ticket and print the wristband",
          body: "Open the Glaecier app and follow the sign next to the scanner, across from the coffee machine. Scan the QR code: the ticket is billed to your Glaecier account and your friend’s wristband is printed.",
        },
        { title: "Enjoy Glaecier together for up to two hours", body: "Your friend wears the printed wristband for the whole visit. You can stay together for up to two hours." },
      ],
    },
    prices: {
      eyebrow: "Prices",
      heading: "One visit, one friend",
      body: "The price depends on when you visit. It is billed to your Glaecier account – nothing is paid on this website.",
      unit: "DKK",
      per: "per friend, per visit",
      offPeak: { label: "Off-peak", price: "249", note: "All other member hours" },
      peak: { label: "Peak hours", price: "349", note: "At the busiest times of day" },
      scheduleLabel: "Peak hours",
      schedule: [
        { days: "Monday – Friday", times: "07–09 · 17–20" },
        { days: "Saturday – Sunday", times: "09–11 · 18–20" },
      ],
    },
    rules: {
      eyebrow: "Good to know",
      heading: "The essentials",
      items: [
        "Your friend may only enter and stay at Glaecier together with you.",
        "You are responsible for your friend following the house rules – including the hilsepligt (our greeting ritual) and respectful behaviour.",
        "Bring a Friend guests can’t join Members Gus.",
      ],
    },
    compare: {
      eyebrow: "Bring a Friend or Open Gus?",
      heading: "Two ways to share Glaecier",
      baf: {
        title: "Bring a Friend",
        body: "A visit together during regular member hours. You buy your friend’s ticket in the Glaecier app when you arrive.",
        meta: "249 / 349 DKK · up to two hours",
      },
      gus: {
        title: "Open Gus",
        body: "A separately booked, guided sauna gus. Your friend books a seat on our website (399 DKK), and you book your own spot in the Glaecier app (99 DKK). Make sure there are spots for you both before you book.",
        cta: "Book a sauna session",
      },
    },
    faq: {
      eyebrow: "Questions",
      heading: "Bring a Friend, answered",
      more: "More questions in the FAQ",
      buy: {
        q: "How do I purchase a Bring a Friend ticket?",
        a: [
          "When you arrive together, open the Glaecier app and follow the instructions on the sign next to the scanner, across from the coffee machine.",
          "Once you’ve scanned the QR code, the ticket is billed to your Glaecier account and the wristband is printed. You must be there yourself and escort your friend in before buying the ticket.",
        ],
      },
      two: { q: "Can I bring two friends?", a: ["Yes – you may bring up to two friends at a time."] },
      gus: {
        q: "Can my friend attend Members Gus?",
        a: [
          "No – guests can’t join Members Gus.",
          "To enjoy a saunagus together, your friend books a seat at Open Gus on our website (399 DKK), and you book your own spot in the Glaecier app (99 DKK). Make sure there are spots for you both before you book.",
        ],
      },
      printer: {
        q: "What if the wristband printer isn’t working?",
        a: ["You may still enter with your friend, but you must email us at community@glaecier.com straight away. Include:"],
        list: ["Your full name", "The date and time of your visit", "Whether you brought one or two friends"],
        warning: "Not reporting it may result in the loss of your membership.",
        cta: "Email the community team",
        mailSubject: "Bring a Friend – wristband printer not working",
        mailBody: "Full name:\nDate and time of visit:\nNumber of friends (one or two):",
      },
      stay: {
        q: "Do I have to stay with my guest?",
        a: ["Yes. Your friend may only enter and stay at Glaecier when accompanied by you, and you are responsible for your friend following all Glaecier rules."],
      },
    },
  },
  concierge: {
    launcher: "Ask Glaecier",
    title: "Digital concierge",
    subtitle: "Answers from Glaecier’s FAQ and live systems",
    close: "Close the concierge",
    restart: "Start over",
    welcome: "Welcome to GLAECIER. I’m your digital assistant. How can I help you today?",
    quick: { "open-gus": "Book Open Gus", membership: "Membership & prices", member: "I’m already a member", visit: "Plan my visit" },
    label: "Your question",
    placeholder: "Ask about visits, membership, Open Gus…",
    send: "Send",
    you: "You",
    bot: "Glaecier",
    source: "From the FAQ",
    fullAnswer: "Full answer in the FAQ",
    readMore: "More on the website",
    faqLanguage: "",
    related: "You might also ask",
    menu: {
      membership: "Membership starts in the free, non-binding lobby: invitations are drawn at random, followed by an intro session.",
      member: "Here’s what members use most.",
      visit: "Glaecier is at Refshalevej 143 on Refshaleøen, right on the water. Without a membership, you visit through Open Gus; members come during these opening hours, live from Glaecier:",
    },
    hours: {
      week: "Members’ opening hours, live from Glaecier:",
      day: "Members’ opening hours on {day}, live from Glaecier:",
      note: "These hours are for members. Not a member? Book an Open Gus session.",
    },
    availability: "The live calendar shows every Open Gus session and the seats still free{day}.",
    availabilityDay: " on {day}",
    login: "Members log in on Flexybox – the button opens it in a new tab.",
    escalate: {
      billing: "I can’t see your account, so I can’t tell what a particular charge was for. Our Community team can check it for you.",
      fee249: "I can’t see your account, so I can’t say what this charge was for. For reference, 249 DKK is the fee for each visit from the 11th in a calendar month – and also the off-peak Bring a Friend price. Our Community team can check your charge.",
      refund: "Refunds depend on your booking, which I can’t see. Our Community team can help – include the email you booked with and the date.",
      cancel: "",
      login: "I can’t access accounts or reset passwords. Try the member login – if you’re still locked out, our Community team can help.",
      booking: "I can’t see or change bookings. Our Community team can look into it – include the email you booked with and the date of the session.",
      human: "Our Community team answers by email – the button opens a new message in your email app.",
    },
    greeting: "Hello. Ask me anything about visiting, Open Gus or membership.",
    thanks: "You’re welcome. Breathe out. Dive in.",
    clarify: "Do you mean one of these?",
    fallback: "I can only help with Glaecier – visits, Open Gus, membership and member life. Try one of these, or ask our Community team.",
    actions: {
      book: "Book Open Gus",
      membership: "Explore membership",
      lobby: "Join Refshaleøen lobby",
      havnegade: "Pre-register Havnegade",
      login: "Member login",
      baf: "Bring a Friend guide",
      directions: "Directions",
      gift: "Gift cards",
      contact: "Contact Community",
      faq: "Read the FAQ",
    },
    contactNote: "Opens your email app – nothing is sent until you send it.",
    contactSubject: "Question from the website",
    ai: "AI assistant",
    aiNote: "Written by AI from Glaecier’s approved answers – check the sources below.",
    thinking: "Looking that up",
    footnote: "The concierge can’t see accounts, bookings or payments, and saves nothing.",
  },
  footer: {
    tagline: "Sauna and community – in the heart of Copenhagen",
    visit: "Visit",
    city: "1432 Copenhagen",
    directions: "Directions",
    contact: "Contact",
    instagram: "Instagram",
    hours: "Members’ opening hours",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    closed: "Closed",
    hoursNote: "Tuesday evenings are reserved for Open Gus.",
    explore: "Explore",
    signup: "Membership",
    login: "Member login",
    book: "Book a sauna session",
    hire: "Private & Corporate Hire",
    giftCards: "Gift cards",
    about: "About",
    cookies: "Cookie policy",
    faq: "FAQ",
    baf: "Bring a Friend",
    language: "Language",
    disclaimer: "Prototype of a new website – not the official glaecier.com.",
  },
};
