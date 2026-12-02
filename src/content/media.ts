// The single place where photographs are chosen for the homepage.
// To swap an image: drop the original in /assets/images, run `npm run media`, then change the slug here.
// Ungraded DSC originals are preferred over the graded/renamed copies for a consistent colour atmosphere.
// Rationale per choice lives in docs/asset-manifest.md.
import inventory from "./media-inventory.json";
import type { Locale } from "@/i18n/config";

export type Slug = keyof typeof inventory;

export type MediaItem = {
  slug: Slug;
  alt: Record<Locale, string>;
  /** CSS object-position, used when the frame crops the photo. */
  position?: string;
};

const m = (slug: Slug, da: string, en: string, position?: string): MediaItem => ({ slug, alt: { da, en }, position });

// Event photos (client, 2026-11-20), shown as pairs in the Private Hire card and as a gallery in the event section.
// Most are small copies (280–630 px wide); larger originals would look sharper.
const events = {
  bar: m("event-bar", "Baren ved et arrangement med juice, dåser og blomster foran den skulpturelle væg", "The bar at an event with juices, cans and flowers in front of the sculptural wall", "50% 40%"),
  samsung: m("event-samsung-sauna", "Saunaen ved et brand-arrangement med logo på ruden og havnen bagved", "The sauna at a brand event with a logo on the window and the harbour beyond", "45% 50%"),
  yogaPool: m("event-yoga-ved-poolen", "Yoga på dækket langs poolen med havnen bagved", "Yoga on the deck along the pool with the harbour beyond", "50% 45%"),
  buffet: m("event-buffet", "Buffet på dækket med brød, skåle og glas", "A buffet on the deck with bread, bowls and glasses", "50% 50%"),
  yogaMats: m("event-yoga-paa-maatter", "Gæster ligger på yogamåtter ved poolen", "Guests lying on yoga mats by the pool", "50% 50%"),
  glasses: m("event-wellness-club", "Glas med låg fra et wellness-arrangement", "Lidded glasses from a wellness event", "50% 50%"),
};

export const media = {
  heroes: {
    // Option A – Golden hour. Only a 1086×1448 phone photo exists; soft on large screens until the original file is supplied.
    a: {
      desktop: m(
        "whatsapp-image-2026-10-06-at-12-22-48",
        "Poolen under pergolaen ved solnedgang, med orange himmel spejlet i vandet",
        "The pool beneath the pergola at sunset, with the orange sky reflected in the water",
        "50% 40%",
      ),
      mobile: m(
        "whatsapp-image-2026-10-06-at-12-22-48",
        "Poolen under pergolaen ved solnedgang, med orange himmel spejlet i vandet",
        "The pool beneath the pergola at sunset, with the orange sky reflected in the water",
        "50% 50%",
      ),
    },
    // Option B – Architectural Nordic.
    b: {
      desktop: m(
        "dsc07485",
        "Trædækket, poolen og pergolaen på Refshaleøen ud mod havnen",
        "The timber deck, pool and pergola at Refshaleøen facing the harbour",
        "50% 62%",
      ),
      mobile: m("dsc07608", "Poolen set fra trappen, med pergola og havn bagved", "The pool seen from the steps, with the pergola and harbour beyond", "50% 60%"),
    },
  },
  // Three photo tiles under the hero. Havnegade only ever gets the client's harbour view, never a Refshaleøen photo.
  quicklinks: {
    refshaleoen: m("dsc07608", "Poolen på Refshaleøen set fra trappen, med pergola og havn bagved", "The pool at Refshaleøen seen from the steps, with the pergola and harbour beyond", "50% 60%"),
    havnegade: m(
      "havnegade-havnebus",
      "Havnen ved solnedgang med en gul havnebus på vandet og byens tårne bag kajen",
      "The harbour at sunset with a yellow harbour bus on the water and the city's spires beyond the quay",
      "70% 50%",
    ),
    // The sauna stoves facing the harbour (client, 2026-11-27).
    book: m("sauna-ovne-mod-havnen", "Saunaens ovne med sten foran de store vinduer ud mod havnen", "The sauna stoves with stones in front of the large windows facing the harbour", "50% 60%"),
    baf: m("dsc08126", "En gæst med saunahat ser ud over havnen og en gul havnebus", "A guest in a sauna hat looking out over the harbour and a yellow harbour bus", "55% 40%"),
    // Event photos two at a time, cycling (see PhotoCycle).
    hire: [
      [events.bar, events.samsung],
      [events.yogaPool, events.buffet],
      [events.yogaMats, events.glasses],
    ],
  },
  // About page (/about/).
  about: {
    hero: m("dsc07485", "Trædækket, poolen og pergolaen på Refshaleøen ud mod havnen", "The timber deck, pool and pergola at Refshaleøen facing the harbour", "50% 62%"),
    intro: [
      m("dsc07850", "Panorama-saunaen med træbænke, sten og vinduer mod havnen", "The panorama sauna with timber benches, stones and windows to the harbour", "50% 55%"),
      m("dsc08126", "En gæst med saunahat ser ud over havnen og en gul havnebus", "A guest in a sauna hat looking out over the harbour and a yellow harbour bus", "60% 50%"),
    ],
    values: [
      m("dsc08088", "En gæst hviler mellem runderne", "A guest resting between rounds", "56% 50%"),
      m("dsc07890", "Poolen med trappe og gelænder under dækkets pergola", "The pool with steps and handrail beneath the deck pergola", "50% 75%"),
      m("dsc08152", "Gæster i saunaen, set gennem grønne blade", "Guests in the sauna, seen through green leaves", "55% 50%"),
    ],
    history: m(
      "historisk-havn",
      "Historisk sort-hvid foto af havnen med badehus, robåde, en træbro og sejlskibe ved kajen",
      "Historic black-and-white photo of the harbour with a bathhouse, rowing boats, a timber bridge and sailing ships at the quay",
      "50% 40%",
    ),
    experience: [
      m("poolkant-ved-solnedgang", "Poolens kant af blå mosaikfliser ved solnedgang", "The pool's blue mosaic edge at sunset", "50% 50%"),
      m("dsc07838", "Spanden med vand ved saunaens varme sten", "The water bucket by the sauna's hot stones", "50% 45%"),
      m("solnedgang-over-havnen", "Solnedgang over havnen, set fra det våde trædæk", "Sunset over the harbour, seen from the wet timber deck", "50% 50%"),
    ],
    community: m("event-gaester-i-haandklaeder", "Gæster i stribede håndklæder hviler på trædækket mellem saunarunderne", "Guests in striped towels resting on the deck between sauna rounds", "50% 50%"),
  },
  // Gift cards: the banner above every footer, and the /gift-card/ page.
  giftCard: {
    // Sharp 2560 px photo (client, 2026-11-24: the 295 px pool-edge photo was too soft full-screen).
    banner: m("dsc08126", "En gæst med saunahat ser ud over havnen og en gul havnebus", "A guest in a sauna hat looking out over the harbour and a yellow harbour bus", "60% 50%"),
    hero: m("dsc08126", "En gæst med saunahat ser ud over havnen og en gul havnebus", "A guest in a sauna hat looking out over the harbour and a yellow harbour bus", "60% 45%"),
    tuesday: m("pool-ved-solnedgang", "Gæster i poolen ved solnedgang, med trædæk, liggestole og skibene ved Holmen bag vandet", "Guests in the pool at sunset, with the timber deck, loungers and the ships at Holmen across the water", "50% 60%"),
  },
  // Photos for the Happenings cards (see happenings.ts).
  happenings: {
    gus: m("dsc07649", "En gusmester gør klar i saunaen med et håndklæde", "A gusmaster preparing in the sauna with a towel", "58% 40%"),
    harbour: m("dsc07593", "En gæst i saunaen ser ud over havnen", "A guest in the sauna looking out over the harbour", "50% 40%"),
  },
  // A quiet human moment straight after the hero: a guest by the window, seen through glass and reflections.
  intro: m(
    "solnedgang-over-havnen",
    "Solnedgang over havnen, set fra det våde trædæk med badestiger og pool",
    "Sunset over the harbour, seen from the wet timber deck with swim ladders and pool",
  ),
  // All supplied photos, including those showing people, are approved for publication (client, 2026-10-30).
  // Changing a slug here also means updating the public/media allow-list in .gitignore (`npm run check:export` catches misses).
  facilities: {
    // "The place" photo (client, 2026-11-24).
    sauna: m("pool-med-havnen-og-holmen", "Poolen på dækket med pergola, liggestole og Holmen med det gamle krigsskib bag vandet", "The pool on the deck with pergola, loungers and Holmen with the old warship across the water", "50% 70%"),
    pool: m("dsc07890", "Poolen med trappe og gelænder under dækkets pergola", "The pool with steps and handrail beneath the deck pergola", "50% 75%"),
    // The pool's mosaic edge at sunset, set against the daytime pool frame (client, 2026-11-06).
    detail: m(
      "poolkant-ved-solnedgang",
      "Poolens kant af blå mosaikfliser ved solnedgang, med liggestole og den gamle mastekran på Holmen bagved",
      "The pool's blue mosaic edge at sunset, with loungers and the old mast crane at Holmen beyond",
    ),
    // Guests in the pool at sunset, with the deck, loungers and Holmen's ships beyond (client, 2026-11-05).
    deck: m(
      "pool-ved-solnedgang",
      "Gæster i poolen ved solnedgang, med trædæk, liggestole og skibene ved Holmen bag vandet",
      "Guests in the pool at sunset, with the timber deck, loungers and the ships at Holmen across the water",
      "50% 60%",
    ),
  },
  experiences: {
    // Phone clip (464×832, 7.9 s) shown at native size; a higher-resolution original would look sharper on large screens.
    clip: {
      src: "/media/experiences-gus.mp4",
      poster: "/media/experiences-gus-poster.jpg",
      alt: {
        da: "En gusmester ved vinduet og gæster på bænkene under en gus i panorama-saunaen",
        en: "A gusmaster by the window and guests on the benches during a gus in the panorama sauna",
      },
    },
    // Order matches experiences.featured in the dictionaries.
    featured: [
      m("dsc07593", "En gæst i saunaen ser ud over havnen", "A guest in the sauna looking out over the harbour", "50% 40%"),
      m("dsc08152", "Gæster i saunaen, set gennem grønne blade", "Guests in the sauna, seen through green leaves", "55% 50%"),
      m("dsc08088", "En gæst hviler mellem runderne", "A guest resting between rounds", "56% 50%"),
    ],
  },
  // Shown as a sticky, screen-height panel on large screens so the crop keeps the harbour and harbour bus in view.
  membership: m("dsc08126", "En gæst med saunahat ser ud over havnen og en gul havnebus", "A guest in a sauna hat looking out over the harbour and a yellow harbour bus", "60% 50%"),
  locations: {
    refshaleoen: m("dsc08017", "En liggestol i træ på dækket ud mod havnen", "A wooden lounger on the deck facing the harbour", "45% 60%"),
    // Harbour view with a harbour bus at sunset (client, 2026-11-04).
    havnegade: m(
      "havnegade-havnebus",
      "Havnen ved solnedgang med en gul havnebus på vandet og byens tårne bag kajen",
      "The harbour at sunset with a yellow harbour bus on the water and the city's spires beyond the quay",
      "62% 50%",
    ),
  },
  hire: {
    // The pool at night with the harbour lights beyond (client, 2026-12-02). Only a 1152×1536 copy exists, so it is soft on wide screens.
    main: m("pool-om-aftenen", "Poolen om aftenen, oplyst i blåt, med havnens lys i mørket bagved", "The pool at night, lit blue, with the harbour lights in the dark beyond", "50% 62%"),
    // A brand morning on the deck: guests between rounds, then the event's welcome sign.
    guests: m("event-gaester-i-haandklaeder", "Gæster i stribede håndklæder hviler på trædækket mellem saunarunderne", "Guests in striped towels resting on the deck between sauna rounds"),
    event: m("event-velkomst-paa-daekket", "Velkomstskilt til et brand-arrangement på dækket, med produkter og håndklæder på podier", "Welcome sign for a brand event on the deck, with products and towels on plinths"),
    gallery: [events.yogaPool, events.bar, events.buffet, events.samsung, events.yogaMats, events.glasses],
  },
  // An archive photo of the old harbour opens the harbour-blue Our Story section: the 250-year tradition, shown.
  // Only a 555×349 copy exists (client, 2026-11-04); a larger scan would look sharper on wide screens.
  philosophy: m(
    "historisk-havn",
    "Historisk sort-hvid foto af havnen med badehus, robåde, en træbro og sejlskibe ved kajen",
    "Historic black-and-white photo of the harbour with a bathhouse, rowing boats, a timber bridge and sailing ships at the quay",
    "50% 28%",
  ),
  og: m("dsc07485", "Glaecier ved Refshaleøen", "Glaecier at Refshaleøen"),
  // Book Open Gus page (/book/).
  book: {
    hero: m("dsc07850", "Panorama-saunaen med træbænke, sten og vinduer mod havnen", "The panorama sauna with timber benches, stones and windows to the harbour", "50% 55%"),
    heat: m("dsc07838", "Spanden med vand ved saunaens varme sten", "The water bucket by the sauna's hot stones", "50% 45%"),
    cold: m("dsc07898", "Trappen ned i den flydende pool under pergolaen", "The steps down into the floating pool beneath the pergola", "45% 70%"),
    rest: m("dsc08000", "Palmer i loungen med udsigt til poolen", "Palms in the lounge with a view of the pool", "45% 50%"),
    arrive: m("dsc07719", "Trappen ned til dækket med havnen og Holmen bagved", "The stairs down to the deck with the harbour and Holmen beyond", "40% 60%"),
  },
  // FAQ page (/faq/): the outdoor pool with Dannebrog and the naval ship F35 at Holmen, framed by palms (client, 2026-12-01;
  // original DSC08007.jpg, 6702 px). Focus low so the short, wide hero crop shows the pool and the harbour water (client, 2026-12-01).
  faq: {
    hero: m(
      "dsc08007",
      "Udendørspoolen og liggestolene på dækket, med Dannebrog og orlogsskibet ved Holmen på den anden side af havnen",
      "The outdoor pool and loungers on the deck, with the Danish flag and the naval ship at Holmen across the harbour",
      "35% 85%",
    ),
  },
  // Bring a Friend page (/bring-a-friend/). The hero is the client's film (baf-film.mp4, client 2026-12-02) with a small
  // inset photo: only a 295 px original exists, so it is never shown larger than about 200 px. Beside the essentials:
  // guests resting together between rounds.
  baf: {
    together: m("event-gaester-i-haandklaeder", "Gæster i stribede håndklæder hviler sammen på trædækket mellem saunarunderne", "Guests in striped towels resting together on the deck between sauna rounds", "50% 50%"),
  },
  // Membership / sign-up page (/signup/).
  signup: {
    // Same harbour photo as the homepage; the portrait frame needs the focus further right to keep the harbour bus.
    havnegade: m(
      "havnegade-havnebus",
      "Havnen ved solnedgang med en gul havnebus på vandet og byens tårne bag kajen",
      "The harbour at sunset with a yellow harbour bus on the water and the city's spires beyond the quay",
      "76% 50%",
    ),
    hero: m("dsc07485", "Trædækket, poolen og pergolaen på Refshaleøen ud mod havnen", "The timber deck, pool and pergola at Refshaleøen facing the harbour", "50% 62%"),
    refshaleoen: m("dsc07608", "Poolen på Refshaleøen set fra trappen, med pergola og havn bagved", "The pool at Refshaleøen seen from the steps, with the pergola and harbour beyond", "50% 60%"),
  },
};

export const getMedia = (item: MediaItem) => inventory[item.slug];
