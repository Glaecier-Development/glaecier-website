import Link from "next/link";
import type { Dictionary } from "@/content/dictionaries";
import { pages } from "@/content/links";
import { media, type MediaItem } from "@/content/media";
import type { Locale } from "@/i18n/config";
import { InternalAction } from "@/components/ui/buttons";
import { CardRail } from "@/components/ui/CardRail";
import { Photo } from "@/components/ui/Photo";
import { PhotoCycle } from "@/components/ui/PhotoCycle";
import { Wordmark } from "@/components/ui/Wordmark";

/** Where each of the three ways in leads: the booking pop-up (via the booking page link), membership and Bring a Friend. */
const wayHref = { "open-gus": pages.bookSessions, membership: pages.signup, "bring-a-friend": pages.bringAFriend };

/** `photos`: one photo, or sets of photos that take turns (each set side by side, see PhotoCycle). */
type Card = { key: keyof Dictionary["quicklinks"]["cards"]; href: string; photos: MediaItem | readonly (readonly MediaItem[])[]; external: boolean };

/**
 * Welcome text, then a sideways-scrolling row of cards, each one a way in, most open first: a single session (no
 * membership needed), membership at Refshaleøen and the Havnegade waitlist (both on /signup/, prices and process
 * before the form), Bring a Friend (its own page) and private hire (further down).
 */
export function Quicklinks({ t, locale }: { t: Dictionary; locale: Locale }) {
  const q = t.quicklinks;
  const cards: Card[] = [
    { key: "book", href: pages.bookSessions(locale), photos: media.quicklinks.book, external: false },
    { key: "refshaleoen", href: `${pages.signup(locale)}#refshaleoen`, photos: media.quicklinks.refshaleoen, external: false },
    { key: "havnegade", href: `${pages.signup(locale)}#havnegade`, photos: media.quicklinks.havnegade, external: false },
    { key: "baf", href: pages.bringAFriend(locale), photos: media.quicklinks.baf, external: false },
    { key: "hire", href: "#private-corporate", photos: media.quicklinks.hire, external: false },
  ];

  // Big photo tiles with the name centred on the photo, like the Locations tiles (client, 2026-11-26).
  const cardClass =
    "group @container relative isolate flex aspect-[4/5] items-center justify-center overflow-hidden text-center text-paper focus-visible:outline-offset-4 focus-visible:outline-ink";
  const zoom = "transition-[scale] duration-[1.2s] ease-calm group-hover:scale-[1.03] motion-reduce:group-hover:scale-100";
  const content = ({ key, photos, external }: Card) => {
    const c = q.cards[key];
    return (
      <>
        <span className="absolute inset-0 -z-20">
          {Array.isArray(photos) ? (
            <PhotoCycle sets={photos} locale={locale} sizes="(min-width: 1024px) 23vw, (min-width: 640px) 30vw, 43vw" imgClassName={zoom} decorative />
          ) : (
            <Photo item={photos as MediaItem} locale={locale} sizes="(min-width: 1024px) 46vw, (min-width: 640px) 60vw, 85vw" className="h-full" imgClassName={zoom} decorative />
          )}
        </span>
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/30 transition-colors duration-500 group-hover:bg-ink/20" />
        <span className="px-6">
          <span className="block font-serif text-[length:min(2.25rem,calc((100cqw-3rem)/7))] leading-none font-light uppercase [text-shadow:0_1px_24px_rgb(0_0_0/0.3)] md:text-6xl">{c.title}</span>
          <span className="eyebrow mt-5 block text-paper/90">{c.tag}</span>
          {external && <span className="sr-only"> {t.nav.newTab}</span>}
        </span>
      </>
    );
  };

  return (
    <section id="welcome" aria-labelledby="welcome-title" className="pt-20 pb-24 md:pt-28 md:pb-36">
      {/* Welcome: what Glaecier is on the left, the three ways in on the right (below it on phones), then the cards. */}
      <div className="container-page mb-10 grid gap-y-12 md:mb-14 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-7">
          {/* The heading is the wordmark itself, as in the site header; the name stays in the text for screen readers. */}
          <h2 id="welcome-title" className="reveal">
            <Wordmark className="h-14 sm:h-20 md:h-24" />
            <span className="sr-only">{q.title}</span>
          </h2>
          <p className="reveal mt-8 font-serif text-3xl leading-tight font-light md:mt-10 md:text-4xl">{q.subtitle}</p>
          <p className="reveal mt-5 max-w-2xl text-lg leading-relaxed text-stone">{q.body}</p>
        </div>
        <div className="reveal lg:col-span-5 lg:self-end">
          <h3 className="eyebrow text-wood">{q.ways.heading}</h3>
          <ul className="mt-4 border-t border-ink/15">
            {q.ways.items.map((w) => (
              <li key={w.id} className="border-b border-ink/15 py-5">
                <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="font-serif text-2xl leading-tight font-light">{w.name}</span>
                  <span className="eyebrow text-stone">{w.who}</span>
                </p>
                <p className="mt-2 leading-relaxed text-stone">{w.body}</p>
                <InternalAction href={wayHref[w.id as keyof typeof wayHref](locale)} variant="text" className="mt-3">
                  {w.cta}
                </InternalAction>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <CardRail label={q.label} previous={q.previous} next={q.next}>
        {cards.map((card) => (
          <li key={card.key} className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[calc((100%-1.5rem)/2.15)]">
            {card.external ? (
              <a href={card.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                {content(card)}
              </a>
            ) : (
              <Link prefetch={false} href={card.href} className={cardClass}>
                {content(card)}
              </Link>
            )}
          </li>
        ))}
      </CardRail>
    </section>
  );
}
