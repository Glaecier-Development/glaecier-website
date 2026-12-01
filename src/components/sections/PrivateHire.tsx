import type { Dictionary } from "@/content/dictionaries";
import { media } from "@/content/media";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { buttonClass } from "@/components/ui/buttons";
import { Photo } from "@/components/ui/Photo";

/**
 * Hospitality rather than conference venue: a full-screen low-lit lounge, then a split with two event photos beside a
 * serif lead, the three offerings as a numbered list and the enquiry CTA.
 */
export function PrivateHire({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section aria-labelledby="hire-title" className="bg-paper pb-28 md:pb-44">
      <div className="relative isolate flex h-svh min-h-[34rem] items-end text-paper">
        <Photo item={media.hire.main} locale={locale} sizes="100vw" effect="parallax" className="absolute! inset-0 -z-10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/70 via-ink/10 via-50% to-transparent" />
        <div className="container-page pb-12 md:pb-20">
          <p className="eyebrow reveal text-paper/85">{t.hire.eyebrow}</p>
          <h2 id="hire-title" className="reveal mt-5 max-w-4xl font-serif text-[2.75rem] leading-[1.02] font-light tracking-[-0.015em] text-balance md:text-8xl">
            {t.hire.heading}
          </h2>
        </div>
      </div>

      <div className="container-page mt-20 grid gap-y-14 md:mt-32 lg:grid-cols-12 lg:gap-x-10">
        {/* Two event photos, offset like a contact sheet: guests between rounds, then the welcome sign. */}
        <div className="flex flex-col gap-6 lg:col-span-5 lg:gap-10">
          <Photo item={media.hire.guests} locale={locale} sizes="(min-width: 1024px) 40vw, 80vw" effect="reveal" className="aspect-[4/5] w-4/5 lg:w-full" />
          <Photo item={media.hire.event} locale={locale} sizes="(min-width: 1024px) 26vw, 60vw" effect="reveal" className="aspect-[2/3] w-3/5 self-end lg:w-2/3" />
        </div>

        {/* #private-corporate (card row, menu, footer) lands here: on the text and the enquiry button, not on the full-screen
            photo above. On large screens the extra margin also shows the photos beside it from their top edge. */}
        <div id="private-corporate" className="lg:col-span-6 lg:col-start-7 lg:scroll-mt-8 lg:pt-6">
          <p className="reveal max-w-xl font-serif text-2xl leading-snug font-light text-ink md:text-3xl">{t.hire.lead}</p>

          <ol className="mt-14 border-t border-ink/15">
            {t.hire.items.map((item, i) => (
              <li key={item.id} id={item.id} className="reveal grid scroll-mt-32 grid-cols-[2.75rem_1fr] border-b border-ink/15 py-8 md:py-10">
                <span className="eyebrow pt-1 text-wood">0{i + 1}</span>
                <div>
                  <p className="eyebrow text-stone">{item.audience}</p>
                  <h3 className="mt-2 font-serif text-3xl font-light md:text-4xl">{item.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-stone">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Real, working contact route (as on the live site); no form is submitted. */}
          <div className="reveal mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={`mailto:${site.email}`} className={buttonClass("dark")}>
              {t.hire.cta}
            </a>
            <a href={`mailto:${site.email}`} className="link-underline py-1 text-sm text-stone">
              {site.email}
            </a>
          </div>
        </div>
      </div>

      {/* Event gallery: moments from past events on the deck and in the sauna (client, 2026-11-20). */}
      <ul className="container-page mt-20 grid grid-cols-2 gap-2 sm:gap-3 md:mt-28 md:grid-cols-3">
        {media.hire.gallery.map((photo) => (
          <li key={photo.slug}>
            <Photo item={photo} locale={locale} sizes="(min-width: 768px) 30vw, 48vw" effect="reveal" className="aspect-[4/5]" />
          </li>
        ))}
      </ul>
    </section>
  );
}
