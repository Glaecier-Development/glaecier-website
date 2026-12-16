import Link from "next/link";
import type { Dictionary } from "@/content/dictionaries";
import { links, pages } from "@/content/links";
import { media } from "@/content/media";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { buttonClass, ExternalAction, InternalAction } from "@/components/ui/buttons";
import { Photo } from "@/components/ui/Photo";
import { SectionIntro } from "@/components/ui/SectionIntro";

/**
 * The two locations as two tall photos side by side, Villa Copenhagen "Rooms / Suites"-style: the name centred on each
 * photo with its status, Refshaleøen linking to Visit & Directions below and Havnegade to its waitlist
 * explanation, each with its own membership action underneath. Havnegade only ever shows the client's harbour view,
 * never a Refshaleøen photo. Visit & Directions (#visit, in the menu) closes the section.
 */
export function Locations({ t, locale }: { t: Dictionary; locale: Locale }) {
  const l = t.locations;
  const v = l.visit;
  const tiles = [
    { id: "refshaleoen", name: l.refshaleoen.name, line: l.tiles.refshaleoen, photo: media.locations.refshaleoen, href: "#visit", action: l.actions.membership, actionHref: `${pages.signup(locale)}#refshaleoen` },
    // The action opens the waitlist form in the booking pop-up (BookingDialog); the tile explains it first on /signup/.
    { id: "havnegade", name: l.havnegade.name, line: l.tiles.havnegade, photo: media.locations.havnegade, href: `${pages.signup(locale)}#havnegade`, action: l.actions.preregister, actionHref: links.signupHavnegade },
  ];
  const textLink = "link-underline self-start py-1 text-sm text-stone transition-colors hover:text-ink";
  return (
    <section aria-labelledby="locations-title" className="py-28 md:py-44">
      <div className="container-page">
        <SectionIntro eyebrow={l.eyebrow} heading={l.heading} headingId="locations-title" className="max-w-3xl text-wood [&_h2]:text-ink" />

        <ul className="mt-16 grid grid-cols-1 gap-x-3 gap-y-10 md:mt-24 md:grid-cols-2 md:gap-x-6">
          {tiles.map((tile) => (
            <li key={tile.id} className="flex flex-col gap-4">
              <Link
                prefetch={false}
                href={tile.href}
                aria-labelledby={`loc-${tile.id} loc-${tile.id}-status`}
                className="group @container relative isolate flex aspect-[4/5] items-center justify-center overflow-hidden text-center text-paper focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <Photo
                  item={tile.photo}
                  locale={locale}
                  sizes="(min-width: 768px) 46vw, 100vw"
                  decorative
                  className="absolute! inset-0 -z-20"
                  imgClassName="transition-[scale] duration-[1.2s] ease-calm group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/30 transition-colors duration-500 group-hover:bg-ink/20" />
                <span className="px-6">
                  {/* Sized to the tile (cqw) so "Refshaleøen", about 7× its font size wide, is never clipped; capped at 48 / 72 px. */}
                  <span id={`loc-${tile.id}`} className="block font-serif text-[length:min(3rem,calc((100cqw-3rem)/7))] leading-none font-light uppercase [text-shadow:0_1px_24px_rgb(0_0_0/0.3)] md:text-[length:min(4.5rem,calc((100cqw-3rem)/7))]">
                    {tile.name}
                  </span>
                  <span id={`loc-${tile.id}-status`} className="eyebrow mt-5 block text-paper/90">
                    {tile.line}
                  </span>
                </span>
              </Link>
              {/* Link adds the base path to the /signup/ link; the booking-app link stays as it is (and opens the pop-up). */}
              <Link prefetch={false} href={tile.actionHref} className={textLink}>
                {tile.action}
              </Link>
            </li>
          ))}
        </ul>

        {/* Visit & Directions: the menu's stable anchor. Lands with its heading below the fixed header. */}
        <section id="visit" aria-labelledby="visit-title" className="mt-20 grid scroll-mt-8 grid-cols-1 gap-y-8 border-t border-ink/15 pt-12 md:mt-28 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-wood">{v.eyebrow}</p>
            <h3 id="visit-title" className="mt-4 font-serif text-4xl leading-[1.05] font-light md:text-5xl">
              {v.heading}
            </h3>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <address className="not-italic">
              <span className="block text-lg">{v.name}</span>
              <span className="block text-lg">
                {site.address.street}, {t.footer.city}
              </span>
              <span className="mt-2 block leading-relaxed text-stone">{v.landmark}</span>
            </address>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ExternalAction href={links.directions} newTab={t.nav.newTab} variant="dark" className="max-sm:w-full">
                {v.directions}
              </ExternalAction>
              <InternalAction href={pages.bookSessions(locale)} variant="text">
                {v.sessions}
              </InternalAction>
              <a href="#opening-hours" className={buttonClass("text")}>
                {v.hours}
              </a>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
