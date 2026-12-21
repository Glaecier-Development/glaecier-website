// Danish copy. Source markers:
//   VERIFIED   – taken or condensed from glaecier.com (checked 2026-10-30)
//   DRAFT      – new copy written for the prototype; tone/claims need approval
//   UNVERIFIED – a factual claim that could not be confirmed on the live site
// Each section has short homepage copy at the top and a `details` block that keeps the full,
// longer content for the future dedicated pages. `details` is not rendered on the homepage.
// Full list in docs/content-audit.md.

export const da = {
  meta: {
    title: "Glaecier – Sauna og fællesskab på vandet i København",
    // VERIFIED (condensed)
    description:
      "Glaecier er et flydende saunafællesskab i København med panorama-sauna og flydende pool med filtreret vand. Medlemsklub på Refshaleøen – snart også i Havnegade.",
  },
  prototype: {
    banner: "Forhåndsvisning af ny hjemmeside – booking foregår i Glaeciers bookingsystem, medlemslogin hos Flexybox.",
    bannerShort: "Forhåndsvisning · login via Flexybox",
  },
  nav: {
    label: "Hovedmenu",
    skip: "Spring til indhold",
    menu: "Menu",
    // Menu labels are English on both languages (client, 2026-11-20).
    homeLabel: "Home",
    close: "Luk menu",
    book: "Book",
    // Flexybox member login (links.memberLogin). English on both languages, like the other menu labels.
    login: "Log in",
    home: "Glaecier – forside",
    newTab: "(åbner i en ny fane)",
    // Pop-up with the live booking app, opened by every "Book" button.
    bookingDialog: {
      title: "Book Open Gus",
      close: "Luk bookingen",
      // The same pop-up opens the sign-up forms in the booking app (titles come from the quicklink cards).
      signup: {
        close: "Luk tilmeldingen",
        frameTitle: "Glaeciers tilmeldingsformular",
        loading: "Henter tilmeldingen…",
        slow: "Tilmeldingen er længere tid om at hente end normalt. Du kan også åbne den i et nyt vindue nedenfor.",
        failedTitle: "Tilmeldingen kan ikke hentes lige nu",
        failedBody: "Tjek din forbindelse og prøv igen, eller åbn tilmeldingen i et nyt vindue.",
        note: "Tilmeldingen foregår i Glaeciers officielle bookingsystem, som er på engelsk.",
        open: "Åbn tilmeldingen i et nyt vindue",
      },
    },
    language: { label: "Sprog", current: "DA", switchTo: "English" },
    // Ids pick the target (see SiteHeader): book → /book/#sessions, membership → /signup/ (children → its location
    // sections, where prices come before the sign-up form), gift-card and faq → their pages, the rest → homepage sections.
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
    // No phone number is published on glaecier.com (checked 2026-11-20), so the menu shows address, email and Instagram.
    contact: { address: "Address", city: "1432 Copenhagen", email: "Email", instagram: "Instagram" },
  },
  hero: {
    line: "Sauna og bad på vandet i København", // DRAFT (condensed from tagline)
    // VERIFIED – site tagline. Kept for metadata/future pages.
    tagline: "Rolige saunaoplevelser på vandet i København – med fokus på velvære, sundhed og fællesskab.",
    primary: "Medlemskab",
    secondary: "Book a sauna session",
    // DRAFT – client-proposed direction (2026-10-30)
    // The place line under the hero wordmark stays English on both languages (client, 2026-11-19).
    video: {
      place: "Copenhagen",
      // Client copy, 2026-12-11.
      positioning: "Flydende sauna og pool på Københavns havn.",
      book: "Book en guidet saunagus",
      noMembership: "Intet medlemskab nødvendigt",
      membership: "Udforsk medlemskab",
      pool: "Køl af i vores flydende pool med filtreret vand.",
      scroll: "Rul for at udforske",
    },
    switcher: { label: "Hero-variant (kun udvikling)", a: "A · Gylden time", b: "B · Nordisk arkitektur", video: "Video" },
  },
  // Welcome text and side-scrolling cards: English on both languages (client, 2026-11-20: "everything in English").
  // Card facts checked against glaecier.com, /gus, /baf and the FAQ on 2026-11-20 (VERIFIED): Open Gus 399 kr, three rounds,
  // open to non-members; BAF members only, up to two friends, from 249 kr per guest in the app; Havnegade opens 2027;
  // lobby sign-up free and without obligation; events by enquiry, Thursday evenings ideal.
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
      heading: "Tre måder at besøge os på",
      items: [
        { id: "open-gus", name: "Open Gus", who: "Intet medlemskab nødvendigt", body: "En guidet saunagus med dyp i den flydende pool – 399 kr. pr. hold.", cta: "Book en gus" },
        {
          id: "membership",
          name: "Medlemskab",
          who: "Fast adgang",
          body: "Kom, når det passer dig – op til 10 besøg om måneden på medlemsvilkårene. Skriv dig i den gratis lobby; invitationer trækkes tilfældigt.",
          cta: "Udforsk medlemskab",
        },
        { id: "bring-a-friend", name: "Bring a Friend", who: "For medlemmers gæster", body: "Medlemmer kan tage op til to venner med, fra 249 kr. pr. gæst.", cta: "Sådan fungerer det" },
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
    statement: "Varme, kulde og havnen – midt i København.", // DRAFT
    // VERIFIED (condensed)
    body: "Et flydende saunafællesskab med panorama-sauna og en flydende pool med filtreret vand – et roligt sted at trække sig tilbage fra byens tempo.",
    details: [
      // VERIFIED
      "Glaecier er et flydende saunafællesskab i København, hvor ro, sundhed og fællesskab mødes året rundt. Et sted på vandet, hvor man kan trække sig tilbage fra byens tempo og finde nærvær midt i det hele.",
      "Panorama-saunaen åbner sig mod havnen, og udenfor ligger en flydende pool med rent, filtreret vand. Her bevæger man sig mellem varme og kulde i en enkel og sanselig oplevelse.",
    ],
  },
  facilities: {
    eyebrow: "Stedet",
    heading: "En moderne husbåd på havnen", // VERIFIED fact, DRAFT phrasing
    items: [
      // VERIFIED (no capacity, temperatures or dimensions are claimed)
      { title: "Panorama-saunaen", body: "Varmen med udsigt over vandet." },
      { title: "Den flydende pool", body: "Rent, filtreret vand – en naturlig overgang fra varme til kulde." },
      { title: "Dæk og lounge", body: "Pooldæk, lounge og en kop kaffe." },
    ],
    details: {
      // VERIFIED
      sauna: "Saunaen åbner sig mod havnen, så udsigten over vandet følger med ind i varmen.",
      pool: "Rent, filtreret vand giver en tryg og naturlig overgang fra varme til kulde.",
      lounge: "Slap af på pooldækket eller i loungen med en kop kaffe. Omklædning og rolige opholdsrum hører med.",
    },
  },
  experiences: {
    eyebrow: "Oplevelser",
    heading: "Varme, duft og damp", // DRAFT
    // VERIFIED (condensed from FAQ)
    lead: "Vand med æteriske olier over de varme sten, tre runder i saunaen og et dyp i poolen imellem.",
    featured: [
      // VERIFIED
      { title: "Open Gus", access: "Kan bookes af alle", meta: "Tirsdage og lørdage · tre runder med en gusmester", action: "Book Open Gus" },
      // VERIFIED
      { title: "Member Gus", access: "Kun for medlemmer", meta: "Af medlemmer, for medlemmer · bookes i appen", action: "Om medlemskab" },
      // VERIFIED (member events) + UNVERIFIED (courses: only source is the Gusmaster-course poster)
      { title: "Særlige oplevelser", access: "Kommende", meta: "Medlemsevents og kurser – detaljer følger", action: "" },
    ],
    cta: "Book a sauna session",
    details: {
      // VERIFIED (FAQ)
      intro:
        "En gus er et saunaritual, hvor vand tilsat æteriske olier hældes over de varme sten. Dampen fylder rummet, og en gusmester guider dig gennem tre runder med afkøling i poolen imellem.",
      items: [
        // VERIFIED (FAQ + /gus). Price deliberately omitted.
        {
          title: "Open Gus",
          meta: "For ikke-medlemmer · tirsdage og lørdage – se tiderne i kalenderen",
          body: "Oplev Glaecier uden medlemskab: tre saunarunder på omkring 12 minutter, dyp i poolen og en let forfriskning.",
        },
        // Days: client, 2026-12-11.
        {
          title: "Member Gus",
          meta: "For medlemmer · mandag, onsdag, torsdag, fredag og søndag · bookes i appen",
          body: "Skabt af medlemmer for medlemmer. Gusmestrene er frivillige fra fællesskabet, og hver session har sin egen energi.",
        },
        // UNVERIFIED – from the "Become a facilitator" brand asset only; dates, price and format unknown.
        {
          title: "Gusmesterkursus",
          meta: "Kommende · detaljer følger",
          body: "For første gang åbner Glaecier for et kursus i gus – håndværket bag varmen, og hvordan man skaber en oplevelse, folk husker.",
        },
        // VERIFIED (mentioned on site; no event programme published)
        { title: "Medlemsevents", meta: "For medlemmer", body: "Som medlem kan du deltage i fællesskabets arrangementer i løbet af året." },
      ],
    },
  },
  membership: {
    eyebrow: "Medlemskab",
    heading: "Et fællesskab på vandet", // DRAFT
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
      // VERIFIED (signup-refshaleoen + FAQ): random invitations, explicitly not a waiting list.
      {
        label: "Refshaleøen",
        title: "Medlemslobbyen",
        body: "Gratis og uforpligtende. Invitationer trækkes tilfældigt – det er ikke en venteliste.",
        cta: "Tilmeld dig lobbyen",
      },
      // The official form (book.glaecier.com/signup/havnegade, 2026-12-11): "Join waiting list for Havnegade".
      {
        label: "Havnegade · åbner 2027",
        title: "Ventelisten",
        body: "Skriv dig uforpligtende på ventelisten, og hør blandt de første, når medlemskabet åbner.",
        cta: "Skriv dig på Havnegade-ventelisten",
      },
    ],
    // VERIFIED (glaecier.com, 2026-10-30)
    price: "Pris efter alder, fra 299 kr./md.",
    details: {
      intro:
        "Glaecier er en privat medlemsklub. Som medlem kommer du, når det passer dig – op til 10 besøg om måneden, inklusive gus og medlemsevents.",
      // NB: the Danish homepage on glaecier.com still says "venteliste" – conflict logged in audit.
      lobby:
        "Tilmelding til lobbyen er gratis og uforpligtende. Invitationer sendes tilfældigt ud for at sikre et mangfoldigt fællesskab – det er ikke en venteliste, og hvornår du tilmeldte dig, har ingen betydning. Inviterede deltager i en obligatorisk introduktion, før medlemskabet starter.",
      havnegade:
        "Skriv dig uforpligtende på Havnegade-ventelisten, og få besked blandt de første, når medlemskabet åbner.",
      facts: ["Op til 10 besøg om måneden", "Pris efter alder – fra 299 kr./md.", "Opstartsgebyr 399 kr. · 3 måneders binding"],
    },
  },
  locations: {
    eyebrow: "Steder",
    heading: "Refshaleøen – og snart Havnegade",
    refshaleoen: {
      name: "Refshaleøen",
      status: "Åben",
      // VERIFIED (condensed)
      body: "For enden af molen over for La Banchina – omgivet af vand, med udsigt over byen.",
    },
    havnegade: {
      name: "Havnegade",
      status: "Kommende · forventet åbning i starten af 2027 – skal bekræftes",
      // VERIFIED (site) but launch details pending.
      body: "Direkte på vandet i hjertet af København. Adresse og åbningsdato bekræftes senere.",
    },
    // Short lines under the photo tiles (client, 2026-11-24). VERIFIED: address and "i starten af 2027" on glaecier.com.
    tiles: { refshaleoen: "Open · Refshalevej 143", havnegade: "Opening early 2027" },
    actions: { membership: "Medlemskab på Refshaleøen", preregister: "Skriv dig på Havnegade-ventelisten" },
    // Besøg og find vej (#visit). VERIFIED (glaecier.com): Refshalevej 143, for enden af molen over for La Banchina.
    visit: {
      eyebrow: "Besøg og find vej",
      heading: "For enden af molen",
      name: "Glaecier Refshaleøen",
      landmark: "For enden af molen over for La Banchina – omgivet af vand, med udsigt over byen.",
      directions: "Find vej",
      sessions: "Se tider for Open Gus",
      hours: "Åbningstider for medlemmer",
    },
    hoursLink: "Åbningstider",
    hoursLabel: "Åbningstider for medlemmer",
    days: ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag", "Søndag"],
    hoursNote: "Tirsdag aften er forbeholdt Open Gus.",
    details: {
      refshaleoen: "Vores første klub ligger for enden af molen over for La Banchina, omgivet af vand og med udsigt over København.",
      havnegade:
        "Direkte på vandet i hjertet af København. Besøg registreres via en app. Adresse, åbningsdato og faciliteter bekræftes senere.",
    },
  },
  hire: {
    eyebrow: "Privat & Erhverv",
    heading: "Saml jeres folk på vandet", // DRAFT
    // VERIFIED (FAQ: events by enquiry, Thursday evenings) + DRAFT phrasing
    lead: "Til udvalgte arrangementer åbner vi Glaecier for private selskaber, virksomheder og brands. Torsdag aften er det oplagte tidspunkt.",
    items: [
      // VERIFIED intent (FAQ); DRAFT phrasing
      { id: "private-hire", audience: "For private selskaber", title: "Privat leje", body: "Sauna og bad for jeres egne gæster – i Glaeciers rolige tempo." },
      // DRAFT – corporate offer not described on the live site
      { id: "corporate-events", audience: "For virksomheder", title: "Firmaarrangementer", body: "Varme, kulde og tid sammen ved havnen – et roligt alternativ til mødelokalet." },
      // DRAFT / UNVERIFIED – brand activations are not mentioned on the live site
      { id: "brand-activations", audience: "For brands", title: "Brand-aktiveringer", body: "Samarbejder med brands, der deler vores værdier om ro, sundhed og fællesskab." },
    ],
    cta: "Forespørg om privat leje",
    details: {
      // VERIFIED (FAQ: events)
      intro:
        "Arrangementer er ikke hverdag hos Glaecier, men vi tager gerne imod forespørgsler. Torsdag aften efter kl. 17 er det oplagte tidspunkt, og større arrangementer kan efter aftale få klubben for sig selv.",
      // VERIFIED (FAQ)
      privateHire: "Saml jeres egne folk om sauna og bad. Glaecier er et stille sted, så vi holder ikke polterabender.",
    },
  },
  philosophy: {
    eyebrow: "Vores historie",
    statement: "En nutidig badeanstalt – i en tradition, der er over 250 år gammel.", // DRAFT, VERIFIED fact
    // VERIFIED (condensed)
    body: "Københavnerne har badet i havnen i over 250 år. Vi bygger videre på traditionen – roligt, inkluderende og i dialog med vores naboer.",
    details: [
      // VERIFIED
      "København har i over 250 år haft badeanstalter langs havnen – fra de første træbadehuse ved Langebro og Rysensteen til de senere offentlige badeanlæg. Glaecier bygger videre på den tradition i en nutidig fortolkning.",
      "Her mødes mennesker på tværs af alder, baggrund og livssituation – for at være sammen eller for sig selv. Gennem samarbejder med NGO’er og minoritetsgrupper arbejder vi for at gøre oplevelsen tilgængelig for flere.",
      "Glaecier er et stille sted. Sauna og badning er rolige aktiviteter, og vi udvikler stedet i dialog med vores naboer.",
    ],
  },
  // Book Open Gus page (/book/). Live dates, gusmasters and seats stay in the official calendar (no public API).
  book: {
    meta: {
      title: "Book en guidet saunagus – Glaecier",
      description: "Open Gus er for alle – også uden medlemskab. En guidet saunagus med tre runder, dyp i poolen og en let forfriskning på Refshaleøen.",
    },
    eyebrow: "Open Gus · Refshaleøen",
    title: "Book en guidet saunagus",
    intro: "Open Gus er en guidet saunagus med afkølende dyp i vores flydende pool. Åben for alle – du behøver ikke være medlem.",
    primary: "Se ledige hold",
    secondary: "Hvad kan jeg forvente?",
    sessions: {
      heading: "Ledige hold",
      // VERIFIED in the live calendar (book.glaecier.com, viewed 2026-12-11): 399 kr. on every session sampled (tirsdag,
      // lørdag and holiday sessions); sessions last 60 or 90 minutes; Tuesday evenings plus Saturdays and extra dates.
      // VERIFIED in the live calendar (book.glaecier.com, viewed 2026-12-11): 399 kr. on every session sampled.
      // The booking app sends no "ready" signal (checked 2026-12-11), so the frame can only say this up front.
      loadingHint: "Tiderne kan være et øjeblik om at blive vist.",
      keyFacts: ["Intet medlemskab nødvendigt", "399 kr. pr. hold", "Refshaleøen · Refshalevej 143"],
      // The live booking system (book.glaecier.com) is embedded below.
      booking: {
        frameTitle: "Glaeciers bookingkalender",
        loading: "Henter kalenderen…",
        slow: "Kalenderen er længere tid om at hente end normalt. Du kan også åbne Glaeciers officielle bookingkalender i et nyt vindue.",
        failedTitle: "Kalenderen kan ikke hentes lige nu",
        failedBody: "Tjek din forbindelse og prøv igen, eller åbn Glaeciers officielle bookingkalender i et nyt vindue.",
        retry: "Prøv igen",
        // The booking app has no Danish version (checked 2026-11-09), so say so rather than surprise.
        note: "Booking og betaling foregår i Glaeciers officielle bookingsystem, som er på engelsk.",
        checkoutNote: "Betalingen åbner her. Hvis den ikke vises, så åbn bookingen i et nyt vindue og vælg dit hold igen.",
        open: "Åbn Glaeciers officielle bookingkalender",
      },
    },
    expect: {
      eyebrow: "Hvad kan du forvente",
      heading: "Varme, kulde og ro",
      items: [
        // VERIFIED (FAQ + /gus)
        { title: "Varmen", body: "Gusmesteren hælder vand med æteriske olier over de varme sten og guider dig gennem tre runder i panorama-saunaen på omkring 12 minutter." },
        { title: "Kulden", body: "Mellem runderne dypper du dig i den flydende pool med rent, filtreret vand." },
        // VERIFIED (light refreshments) + DRAFT phrasing
        { title: "Roen", body: "Bagefter venter en let forfriskning og tid til at lande ved vandet." },
      ],
    },
    practical: {
      eyebrow: "Praktisk",
      heading: "Før du kommer",
      items: [
        // VERIFIED
        { label: "Hvor", value: "Refshalevej 143, 1432 København", note: "For enden af molen over for La Banchina." },
        { label: "Hvornår", value: "Open Gus holdes tirsdage og lørdage.", note: "Se tider og ekstra datoer i kalenderen." },
        { label: "For hvem", value: "Alle – du behøver ikke at være medlem" },
        // VERIFIED in the live calendar, 2026-12-11.
        { label: "Pris", value: "399 kr. pr. hold, betales online, når du booker" },
        // VERIFIED in the live calendar, 2026-12-11: sessions last 60 or 90 minutes and show "Fully booked" when full.
        { label: "Varighed", value: "Se start- og sluttid for det hold, du vælger" },
        { label: "Booking", value: "Vælg et hold for at se gusmester og ledige pladser, og reservér og betal i Glaeciers bookingsystem.", note: "„Fully booked“ betyder, at der ikke er flere pladser." },
        // Client, 2026-12-11: swimwear bottoms are required in the sauna.
        { label: "Godt at vide", value: "I saunaen skal du have underdel af badetøj på og sidde på et håndklæde." },
      ],
      faqLinks: [
        { id: "swimwear", label: "Badetøj og håndklæde" },
        { id: "open-gus-cancellation", label: "Afbestilling" },
        { id: "lost-and-found", label: "Glemte ting" },
      ],
      directions: "Find vej",
      faq: "Alle spørgsmål",
      contact: "Spørgsmål? Skriv til",
    },
    member: {
      heading: "Vil du komme oftere?",
      // VERIFIED (membership details)
      body: "Som medlem kommer du, når det passer dig – op til 10 besøg om måneden, inklusive gus og medlemsevents.",
      cta: "Udforsk medlemskab",
    },
  },
  // Membership / sign-up page (/signup/). Both forms stay on glaecier.com (reCAPTCHA, terms, no public API).
  signup: {
    meta: {
      title: "Bliv medlem – Glaecier",
      description: "Tilmeld dig medlemslobbyen på Refshaleøen eller Havnegade-ventelisten. Gratis og uforpligtende.",
    },
    eyebrow: "Bliv en del af Glaecier",
    title: "Vælg dit sted. Find din ro.", // VERIFIED (glaecier.com/signup)
    // VERIFIED (lobby process, as in the points below).
    intro: "Gratis at tilmelde sig. Medlemskab sker efter invitation: du tilmelder dig lobbyen, invitationer trækkes tilfældigt, og inviterede deltager i en introduktion, før de starter.",
    bookOpenGus: "Book en enkelt gus",
    perks: {
      heading: "Glaecier membership",
      body: "As a member you have access to events and experiences you won’t find anywhere else – Members Gus every Monday, Wednesday, Thursday, Friday and Sunday, member events and exclusive discounts at local shops. Up to 10 visits a month on the water in Copenhagen.",
      cta: "How to join",
      baf: "Members can bring up to two friends – Bring a Friend",
    },
    refshaleoen: {
      status: "Åben · Medlemslobby",
      name: "Refshaleøen",
      title: "Bliv en del af medlemslobbyen",
      body: "Vores første saunafællesskab – på vandet, med udsigt over København.", // VERIFIED
      // VERIFIED (signup-refshaleoen + FAQ)
      points: [
        "Tilmeldingen er gratis og uforpligtende.",
        "Invitationer sendes tilfældigt ud for at sikre et mangfoldigt fællesskab.",
        "Det er ikke en venteliste – alle har lige stor chance, uanset hvornår de tilmeldte sig.",
        "Inviterede deltager i en obligatorisk introduktion, før medlemskabet starter.",
      ],
      // VERIFIED: prices, fee and binding as in prices below.
      priceLine: "Fra 299 kr./md. efter alder · Opstartsgebyr 399 kr. · 3 måneders binding · Priser fra 1. januar 2027",
      cta: "Tilmeld dig medlemslobbyen",
      ctaNote: "Gratis at tilmelde sig. Medlemskab sker efter invitation.",
    },
    havnegade: {
      status: "Åbner i 2027 · Venteliste", // the official form says "waiting list" (2026-12-11)
      name: "Havnegade",
      title: "Vær med fra begyndelsen",
      body: "Et nyt frirum på vandet midt i byen – sauna, badning og ro.", // VERIFIED (condensed)
      points: [
        "Havnegade er en kommende lokation. Åbningsdato og detaljer bekræftes senere.",
        "Ventelisten er uforpligtende og viser blot din interesse.",
        "Du får besked blandt de første, når vi åbner for medlemskab.", // VERIFIED
      ],
      cta: "Skriv dig på Havnegade-ventelisten",
    },
    prices: {
      eyebrow: "Medlemskab på Refshaleøen",
      heading: "Pris efter alder",
      // VERIFIED (signup-refshaleoen, 2026-11-02)
      // New prices from 1 January 2027 (client, 2026-11-30).
      validFrom: "Priser fra 1. januar 2027",
      tiers: [
        { who: "18–24 år & studerende", price: "299" },
        { who: "25–29 år", price: "399" },
        { who: "30–65 år", price: "499" },
        { who: "65+ år", price: "399" },
      ],
      unit: "kr./md.",
      includes: "Op til 10 besøg om måneden, inklusive gus og medlemsevents.",
      terms: ["Opstartsgebyr 399 kr.", "Binding de første tre måneder", "Opsigelse med én måneds varsel til den 1. i måneden"],
      termsLink: "Medlems- og abonnementsvilkår",
      havnegade: "Priser for Havnegade er endnu ikke offentliggjort.",
    },
    steps: {
      eyebrow: "Sådan bliver du medlem",
      heading: "Tre rolige skridt",
      // VERIFIED (lobby process)
      items: [
        { title: "Tilmeld dig lobbyen", body: "Gratis og uforpligtende – i Glaeciers officielle bookingsystem." },
        { title: "Invitationer trækkes tilfældigt", body: "Alle i lobbyen har lige stor chance – når som helst." },
        { title: "Introduktion, og så er du medlem", body: "Inviterede deltager i en obligatorisk introduktion, før medlemskabet starter." },
      ],
    },
    privacy: "Tilmeldingen foregår i Glaeciers officielle bookingsystem (book.glaecier.com), som åbner i et vindue på denne side. Denne side gemmer ingen oplysninger.",
    gus: { heading: "Vil du opleve Glaecier uden at være medlem?", cta: "Book en enkelt gus" }, // VERIFIED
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
  // FAQ page (/faq/). The questions and answers themselves are in src/content/faq.ts (English, from the official FAQ).
  faq: {
    meta: {
      title: "Ofte stillede spørgsmål – Glaecier",
      description: "Svar om medlemskab, Open Gus, armbånd, Bring a Friend og besøg hos Glaecier på Refshaleøen.",
    },
    eyebrow: "Spørgsmål og svar",
    title: "Ofte stillede spørgsmål",
    intro: "Medlemskab, Open Gus, armbånd og tiden på vandet — besvaret ét sted.",
    search: {
      label: "Søg i spørgsmålene",
      placeholder: "Søg, fx armbånd",
      clear: "Ryd søgningen",
      results: "{n} svar",
      one: "1 svar",
      try: "Prøv",
      suggestions: ["Opening hours", "Membership price", "Open Gus", "Cancellation", "Wristband", "Bring a Friend"],
      emptyTitle: "Ingen svar på “{q}”",
      emptyBody: "Prøv et andet ord eller et af forslagene ovenfor – eller spørg vores community-team, der gerne hjælper.",
    },
    popular: "Populære spørgsmål",
    topics: "Emner",
    related: "Relaterede spørgsmål",
    copy: "Kopiér link",
    copied: "Linket er kopieret",
    copyFailed: "Linket står nu i adresselinjen",
    actions: { book: "Book en saunagus", lobby: "Tilmeld dig lobbyen", havnegade: "Skriv dig på Havnegade-ventelisten", contact: "Kontakt community" },
    help: {
      heading: "Har du stadig spørgsmål? Vi hjælper gerne.",
      body: "Kan du ikke finde det, du leder efter? Vores community-team hjælper gerne.",
      cta: "Kontakt community",
    },
  },
  // Bring a Friend-siden (/bring-a-friend/). VERIFIED mod glaecier.com/baf (sidst ændret 2025-08-07, læst 2026-12-02).
  baf: {
    meta: {
      title: "Bring a Friend – Glaecier",
      description: "Del Glaecier med en ven: sådan tager medlemmer en gæst med, priser i og uden for spidsbelastning og det vigtigste at vide.",
    },
    eyebrow: "For medlemmer",
    title: "Bring a Friend.",
    subheading: "Nogle øjeblikke er bedre, når de deles.",
    intro: "Inviter en ven med ind i dit fristed på vandet.",
    heroCta: "Sådan virker det",
    hero: {
      facts: [
        { label: "Gæstepris", value: "Fra 249 kr." },
        { label: "Pr. besøg", value: "Op til 2 timer" },
        { label: "Ad gangen", value: "Maks. 2 venner" },
      ],
      factsNote: "I medlemmernes åbningstid · 349 kr. i spidsbelastning",
      stepsLabel: "I tre trin",
      steps: ["Kom til Glaecier sammen", "Køb gæstebilletten i Glaecier-appen", "Nyd op til to timer sammen"],
    },
    steps: {
      eyebrow: "Sådan virker det",
      heading: "Tre enkle trin",
      items: [
        { title: "Kom sammen", body: "Kom til Glaecier sammen med din ven. Du skal selv være til stede og følge din ven ind, før du køber billetten." },
        {
          title: "Køb gæstebilletten og print armbåndet",
          body: "Åbn Glaecier-appen og følg skiltet ved scanneren over for kaffemaskinen. Scan QR-koden: billetten trækkes på din Glaecier-konto, og din vens armbånd bliver printet.",
        },
        { title: "Nyd Glaecier sammen i op til to timer", body: "Din ven bærer det printede armbånd under hele besøget. I kan være her sammen i op til to timer." },
      ],
    },
    prices: {
      eyebrow: "Priser",
      heading: "Ét besøg, én ven",
      body: "Prisen afhænger af, hvornår I kommer. Den trækkes på din Glaecier-konto – der betales intet på denne hjemmeside.",
      unit: "kr.",
      per: "pr. ven, pr. besøg",
      offPeak: { label: "Uden for spidsbelastning", price: "249", note: "Alle andre timer i medlemmernes åbningstid" },
      peak: { label: "Spidsbelastning", price: "349", note: "På dagens travleste tidspunkter" },
      scheduleLabel: "Spidsbelastning",
      schedule: [
        { days: "Mandag – fredag", times: "07–09 · 17–20" },
        { days: "Lørdag – søndag", times: "09–11 · 18–20" },
      ],
    },
    rules: {
      eyebrow: "Godt at vide",
      heading: "Det vigtigste",
      items: [
        "Din ven må kun komme ind og opholde sig i Glaecier sammen med dig.",
        "Du har ansvaret for, at din ven følger husets regler – herunder hilsepligten og en respektfuld adfærd.",
        "Gæster på Bring a Friend kan ikke deltage i Members Gus.",
      ],
    },
    compare: {
      eyebrow: "Bring a Friend eller Open Gus?",
      heading: "To måder at dele Glaecier på",
      baf: {
        title: "Bring a Friend",
        body: "Et besøg sammen i medlemmernes almindelige åbningstid. Du køber din vens billet i Glaecier-appen, når I ankommer.",
        meta: "249 / 349 kr. · op til to timer",
      },
      gus: {
        title: "Open Gus",
        body: "En særskilt booket, guidet saunagus. Din ven booker en plads på vores hjemmeside (399 kr.), og du booker din egen plads i Glaecier-appen (99 kr.). Sørg for, at der er plads til jer begge, før I booker.",
        cta: "Book a sauna session",
      },
    },
    faq: {
      eyebrow: "Spørgsmål",
      heading: "Bring a Friend – spørgsmål og svar",
      more: "Flere spørgsmål i FAQ’en",
      buy: {
        q: "Hvordan køber jeg en Bring a Friend-billet?",
        a: [
          "Når I ankommer sammen, åbner du Glaecier-appen og følger vejledningen på skiltet ved scanneren over for kaffemaskinen.",
          "Når du har scannet QR-koden, trækkes billetten på din Glaecier-konto, og armbåndet bliver printet. Du skal selv være til stede og følge din ven ind, før du køber billetten.",
        ],
      },
      two: { q: "Må jeg tage to venner med?", a: ["Ja – du må tage op til to venner med ad gangen."] },
      gus: {
        q: "Kan min ven deltage i Members Gus?",
        a: [
          "Nej – gæster kan ikke deltage i Members Gus.",
          "Vil I nyde en saunagus sammen, booker din ven en plads på Open Gus på vores hjemmeside (399 kr.), og du booker din egen plads i Glaecier-appen (99 kr.). Sørg for, at der er plads til jer begge, før I booker.",
        ],
      },
      printer: {
        q: "Hvad gør jeg, hvis armbåndsprinteren ikke virker?",
        a: ["I må stadig gå ind sammen, men du skal straks skrive til community@glaecier.com med:"],
        list: ["Dit fulde navn", "Dato og tidspunkt for besøget", "Om du havde én eller to venner med"],
        warning: "Hvis det ikke bliver meldt, kan du miste dit medlemskab.",
        cta: "Skriv til community-teamet",
        mailSubject: "Bring a Friend – armbåndsprinteren virker ikke",
        mailBody: "Fulde navn:\nDato og tidspunkt for besøget:\nAntal venner (én eller to):",
      },
      stay: {
        q: "Skal jeg blive sammen med min gæst?",
        a: ["Ja. Din ven må kun komme ind og opholde sig i Glaecier sammen med dig, og du har ansvaret for, at din ven følger alle Glaeciers regler."],
      },
    },
  },
  concierge: {
    launcher: "Spørg Glaecier",
    title: "Digital concierge",
    subtitle: "Svar fra Glaeciers FAQ og live-systemer",
    close: "Luk conciergen",
    restart: "Start forfra",
    welcome: "Velkommen til GLAECIER. Jeg er din digitale assistent. Hvordan kan jeg hjælpe dig i dag?",
    quick: { "open-gus": "Book Open Gus", membership: "Medlemskab og priser", member: "Jeg er allerede medlem", visit: "Planlæg dit besøg" },
    label: "Dit spørgsmål",
    placeholder: "Spørg om besøg, medlemskab, Open Gus…",
    send: "Send",
    you: "Dig",
    bot: "Glaecier",
    source: "Fra FAQ’en",
    fullAnswer: "Hele svaret i FAQ’en",
    readMore: "Læs mere på hjemmesiden",
    faqLanguage: "Svarene er på engelsk, ligesom vores FAQ.",
    related: "Du kan også spørge om",
    menu: {
      membership: "Medlemskab begynder i den gratis og uforpligtende lobby: invitationerne trækkes tilfældigt, og derefter følger et introforløb.",
      member: "Her er det, medlemmer bruger mest.",
      visit: "Glaecier ligger på Refshalevej 143 på Refshaleøen, lige ved vandet. Uden medlemskab besøger du os via Open Gus; medlemmer kommer i disse åbningstider, live fra Glaecier:",
    },
    hours: {
      week: "Medlemmernes åbningstider, live fra Glaecier:",
      day: "Medlemmernes åbningstider – {day} – live fra Glaecier:",
      note: "Åbningstiderne gælder for medlemmer. Ikke medlem? Book en Open Gus.",
    },
    availability: "Live-kalenderen viser alle Open Gus-sessioner og de ledige pladser{day}.",
    availabilityDay: " ({day})",
    login: "Medlemmer logger ind hos Flexybox – knappen åbner det i en ny fane.",
    escalate: {
      billing: "Jeg kan ikke se din konto, så jeg kan ikke sige, hvad en bestemt opkrævning dækker. Community-teamet kan tjekke det for dig.",
      fee249: "Jeg kan ikke se din konto, så jeg kan ikke sige, hvad opkrævningen dækker. Til orientering er 249 kr. gebyret for hvert besøg fra det 11. i en kalendermåned – og også prisen for Bring a Friend uden for spidsbelastning. Community-teamet kan tjekke din opkrævning.",
      refund: "Refusion afhænger af din booking, som jeg ikke kan se. Community-teamet hjælper gerne – skriv den e-mail, du bookede med, og datoen.",
      cancel: "",
      login: "Jeg har ikke adgang til konti og kan ikke nulstille adgangskoder. Prøv medlemslogin – og skriv til community-teamet, hvis du stadig ikke kan komme ind.",
      booking: "Jeg kan ikke se eller ændre bookinger. Community-teamet kan undersøge det – skriv den e-mail, du bookede med, og datoen for sessionen.",
      human: "Community-teamet svarer på e-mail – knappen åbner en ny besked i dit e-mailprogram.",
    },
    greeting: "Hej. Spørg mig om besøg, Open Gus eller medlemskab.",
    thanks: "Selv tak. Breathe out. Dive in.",
    clarify: "Mener du et af disse?",
    fallback: "Jeg kan kun hjælpe med Glaecier – besøg, Open Gus, medlemskab og livet som medlem. Prøv et af disse, eller spørg community-teamet.",
    actions: {
      book: "Book Open Gus",
      membership: "Udforsk medlemskab",
      lobby: "Tilmeld lobbyen på Refshaleøen",
      havnegade: "Forhåndstilmeld Havnegade",
      login: "Medlemslogin",
      baf: "Guide til Bring a Friend",
      directions: "Rutevejledning",
      gift: "Gavekort",
      contact: "Kontakt community",
      faq: "Læs FAQ’en",
    },
    contactNote: "Åbner dit e-mailprogram – intet sendes, før du selv trykker send.",
    contactSubject: "Spørgsmål fra hjemmesiden",
    ai: "AI-assistent",
    aiNote: "Skrevet af AI ud fra Glaeciers godkendte svar – tjek kilderne nedenfor.",
    thinking: "Jeg slår det op",
    footnote: "Conciergen kan ikke se konti, bookinger eller betalinger og gemmer intet.",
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

export type Dictionary = typeof da;
