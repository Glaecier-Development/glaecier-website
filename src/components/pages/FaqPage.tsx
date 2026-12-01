import type { Dictionary } from "@/content/dictionaries";
import { faq, type FaqBlock } from "@/content/faq";
import { media } from "@/content/media";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { DayHours } from "@/lib/open-hours";
import { buttonClass } from "@/components/ui/buttons";
import { FaqBrowser } from "@/components/ui/FaqBrowser";
import { PageHero } from "@/components/ui/PageHero";

/** Answer text for the structured data: the visible answer without markup (the hours as listed at build time). */
const answerText = (blocks: FaqBlock[], hours: DayHours[], days: readonly string[], closed: string) =>
  blocks
    .map((b) =>
      typeof b === "string" ? b : "list" in b ? b.list.join("\n") : "heading" in b ? b.heading : hours.map((h, i) => `${days[i]}: ${h.closed ? closed : `${h.open}–${h.close}`}`).join("\n"),
    )
    .join("\n\n")
    .replace(/\*\*|\*/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/**
 * FAQ page: a short editorial hero, the searchable answers and a quiet closing contact section. The questions are
 * visible on the page and written by Glaecier, so FAQPage structured data describes them (schema.org); whether a search
 * engine shows anything special for it is up to the search engine.
 */
export function FaqPage({ t, locale, hours }: { t: Dictionary; locale: Locale; hours: DayHours[] }) {
  const f = t.faq;
  const structured = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.flatMap((c) => c.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: answerText(i.a, hours, t.footer.days, t.footer.closed) } }))),
  };
  return (
    <>
      <PageHero item={media.faq.hero} locale={locale} eyebrow={f.eyebrow} title={f.title} intro={f.intro} compact />
      <FaqBrowser t={f} locale={locale} hours={hours} days={t.footer.days} closed={t.footer.closed} newTab={t.nav.newTab} />

      <section aria-labelledby="faq-help" className="border-t border-ink/10 bg-paper py-24 md:py-36">
        <div className="container-page max-w-3xl text-center">
          <h2 id="faq-help" className="font-serif text-4xl leading-[1.08] text-balance md:text-6xl">
            {f.help.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-stone">{f.help.body}</p>
          <a href={`mailto:${site.email}`} className={buttonClass("dark", "mt-10 max-sm:w-full")}>
            {f.help.cta}
          </a>
          <p className="mt-5 text-sm text-stone">
            <a href={`mailto:${site.email}`} className="link-underline py-1">
              {site.email}
            </a>
          </p>
        </div>
      </section>

      {/* "<" escaped so answer text can never close the script element. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }} />
    </>
  );
}
