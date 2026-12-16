import Link from "next/link";
import type { Dictionary } from "@/content/dictionaries";
import { links, pages } from "@/content/links";
import { media } from "@/content/media";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { BookingFrame } from "@/components/ui/BookingFrame";
import { buttonClass, ExternalAction, InternalAction } from "@/components/ui/buttons";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { SectionIntro } from "@/components/ui/SectionIntro";

type Props = { t: Dictionary; locale: Locale };

// Uneven frames, as in Experiences, so the three moments read as an editorial sequence rather than a card row.
const frames = ["aspect-[4/5]", "aspect-[4/5] md:mt-24", "aspect-[4/5] md:mt-12"];

/**
 * Book a guided sauna session (Open Gus). The page never shows dates, gusmasters or seats itself: it embeds Glaecier's live booking app
 * (book.glaecier.com), where the calendar, booking and Flexybox payment happen, with a link to open it on its own.
 */
export function BookPage({ t, locale }: Props) {
  const b = t.book;
  const booking = b.sessions.booking;
  return (
    <>
      <PageHero item={media.book.hero} locale={locale} eyebrow={b.eyebrow} title={b.title} intro={b.intro}>
        <a href="#sessions" className={buttonClass("solid", "max-sm:w-full")}>
          {b.primary}
        </a>
        <a href="#expect" className={buttonClass("text", "md:border md:border-current/60 md:bg-none md:px-7 md:py-4 md:hover:border-current md:hover:bg-paper/10")}>
          {b.secondary}
        </a>
      </PageHero>

      {/* Available sessions: a heading, the three things a guest needs first (no membership, the price, the place) and
          the live booking app straight away, so the first dates show on landing (desktop) or after this short block
          (phones). Every "Book" action in the header, menu, homepage and this page's hero lands on #sessions; the global
          scroll padding keeps the heading below the fixed header. The other details are in "Before you come". */}
      <section id="sessions" aria-labelledby="sessions-title" className="bg-paper pt-3 pb-24 max-sm:-scroll-mt-[0.4375rem] sm:pt-8 md:pt-10 md:pb-32">
        <div className="container-page flex flex-col gap-2 sm:gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            {/* The hero above already says "Open Gus · Refshaleøen"; phones skip it here to bring the times up. */}
            <p className="eyebrow text-wood max-sm:hidden">{b.eyebrow}</p>
            <h2 id="sessions-title" className="font-serif text-[2rem] leading-none font-light sm:mt-2 sm:text-4xl md:text-5xl">
              {b.sessions.heading}
            </h2>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:gap-x-5 sm:text-[0.9375rem] lg:pb-1">
            {b.sessions.keyFacts.map((fact, i) => (
              <li key={fact} className={`flex items-center gap-2 ${i === 1 ? "font-bold" : ""}`}>
                <span aria-hidden="true" className="size-1.5 rounded-full bg-wood" />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        {/* The live booking app in a charcoal frame, with the only link to the official calendar right above it (it stays
            when the frame can't load). The app scrolls inside itself because a cross-origin frame can't report its height.
            No entrance animation: its offset would throw off the jump to #sessions. */}
        <div className="container-page mt-3 md:mt-6">
          <div className="-mx-5 bg-ink px-5 pt-1.5 pb-6 text-paper sm:mx-0 sm:px-6 sm:pt-4 sm:pb-6">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-6 sm:mb-3">
              <ExternalAction href={links.bookingApp} newTab={t.nav.newTab} variant="text" className="text-paper max-sm:tracking-[0.04em] max-sm:normal-case">
                {booking.open}
                <span aria-hidden="true">↗</span>
              </ExternalAction>
              <p className="text-[0.8125rem] text-paper/70 sm:text-sm">{b.sessions.loadingHint}</p>
            </div>
            <BookingFrame
              src={links.bookingApp}
              text={{ ...booking, newTab: t.nav.newTab }}
              openLink={false}
              holdAnchor="sessions"
              className="-mx-2 h-[calc(100svh-12rem)] min-h-[15rem] sm:mx-0 md:h-[min(85svh,56rem,calc(100svh-10rem))]"
            />
          </div>
        </div>
      </section>

      {/* What to expect: the three moments of a gus. */}
      <section id="expect" aria-labelledby="expect-title" className="bg-sand/60 py-24 md:py-40">
        <div className="container-page">
          <SectionIntro eyebrow={b.expect.eyebrow} heading={b.expect.heading} headingId="expect-title" className="max-w-3xl text-wood [&_h2]:text-ink" />
          <ol className="mt-16 grid gap-14 sm:grid-cols-3 sm:gap-6 md:mt-24 md:gap-10">
            {b.expect.items.map((item, i) => (
              <li key={item.title} className="reveal">
                <Photo item={[media.book.heat, media.book.cold, media.book.rest][i]} locale={locale} sizes="(min-width: 640px) 30vw, 100vw" className={frames[i]} />
                <p className="eyebrow mt-6 text-wood">0{i + 1}</p>
                <h3 className="mt-2 font-serif text-3xl font-light">{item.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-stone">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Practical information. */}
      <section aria-labelledby="practical-title" className="bg-paper py-24 md:py-40">
        <div className="container-page grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          <Photo item={media.book.arrive} locale={locale} sizes="(min-width: 1024px) 40vw, 90vw" effect="reveal" className="aspect-[4/5] w-11/12 sm:w-3/4 lg:col-span-5 lg:w-full" />
          <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
            <SectionIntro eyebrow={b.practical.eyebrow} heading={b.practical.heading} headingId="practical-title" className="text-wood [&_h2]:text-ink" />
            <dl className="reveal mt-12 border-t border-ink/15">
              {b.practical.items.map((item) => (
                <div key={item.label} className="grid gap-1 border-b border-ink/15 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="eyebrow pt-1 text-wood">{item.label}</dt>
                  <dd>
                    <span className="text-lg">{item.value}</span>
                    {"note" in item && item.note && <span className="mt-1 block text-sm text-stone">{item.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            {/* Exact answers in the FAQ (each link opens its question). */}
            <ul className="reveal mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {b.practical.faqLinks.map((q) => (
                <li key={q.id}>
                  <Link prefetch={false} href={`${pages.faq(locale)}#${q.id}`} className="link-underline py-1 text-ink">
                    {q.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="reveal mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ExternalAction href={links.directions} newTab={t.nav.newTab} variant="dark">
                {b.practical.directions}
              </ExternalAction>
              <InternalAction href={pages.faq(locale)} variant="text">
                {b.practical.faq}
              </InternalAction>
            </div>
            <p className="reveal mt-8 text-sm text-stone">
              {b.practical.contact}{" "}
              <a href={`mailto:${site.email}`} className="link-underline py-1 text-ink">
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Bridge to membership, in the page's own grid and type: heading left, text with its button right under it. */}
      <section aria-labelledby="member-title" className="bg-sand/60 py-16 md:py-20">
        <div className="reveal container-page grid grid-cols-1 gap-y-5 lg:grid-cols-12 lg:items-start lg:gap-x-10">
          <h2 id="member-title" className="font-serif text-4xl leading-[1.05] font-light lg:col-span-5 md:text-5xl">
            {b.member.heading}
          </h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="max-w-md text-lg leading-relaxed text-stone">{b.member.body}</p>
            <InternalAction href={pages.signup(locale)} variant="dark" className="mt-6 max-sm:w-full">
              {b.member.cta}
            </InternalAction>
          </div>
        </div>
      </section>
    </>
  );
}
