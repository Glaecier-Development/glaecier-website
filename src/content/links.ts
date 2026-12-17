// GLAECIER's official systems. Booking, payment, sign-up and login stay on them. Checked 2026-11-02 (Refinement 06
// audit, docs/refinement-06.md): the glaecier.com forms offer no public API or approved embed, so /signup/ hands over
// to these URLs. The booking app is the exception: it sends no X-Frame-Options or frame-ancestors (checked 2026-11-09),
// so /book/ embeds it.
import type { Locale } from "@/i18n/config";

export const links = {
  /** Live booking app (calendar, seats, guest checkout via Flexybox), embedded on /book/. */
  bookingApp: "https://book.glaecier.com/",
  /** Flexybox member login. */
  memberLogin: "https://profile.flexybox.com/glaecier/sign-in",
  /** Refshaleøen membership lobby sign-up in the booking app, opened in the booking pop-up (client, 2026-11-25). */
  signupRefshaleoen: "https://book.glaecier.com/signup/refshaleoen",
  /** Havnegade waitlist ("Join waiting list for Havnegade") in the booking app, opened in the booking pop-up. */
  signupHavnegade: "https://book.glaecier.com/signup/havnegade",
  /** Membership and subscription terms (linked from the official sign-up form). */
  membershipTerms: "https://glaecier.com/glaeciers-membership-and-subscription-terms/",
  faq: { da: "https://glaecier.com/faq/", en: "https://glaecier.com/en/faq-en/" } satisfies Record<Locale, string>,
  /** Directions to Refshalevej 143. */
  directions: "https://www.google.com/maps/search/?api=1&query=Glaecier%2C%20Refshalevej%20143%2C%201432%20K%C3%B8benhavn",
} as const;

/** The site's own pages. Next's Link adds the base path. */
export const pages = {
  home: (l: Locale) => `/${l}/`,
  book: (l: Locale) => `/${l}/book/`,
  /** The facts and the live calendar on the booking page. Every "Book" link points here; with JavaScript the booking
   *  pop-up opens the calendar instead (client, 2026-12-16), except on the booking page itself, where it scrolls there. */
  bookSessions: (l: Locale) => `/${l}/book/#sessions`,
  signup: (l: Locale) => `/${l}/signup/`,
  giftCard: (l: Locale) => `/${l}/gift-card/`,
  about: (l: Locale) => `/${l}/about/`,
  cookies: (l: Locale) => `/${l}/cookie-policy/`,
  faq: (l: Locale) => `/${l}/faq/`,
  bringAFriend: (l: Locale) => `/${l}/bring-a-friend/`,
};
export type Page = keyof typeof pages;
