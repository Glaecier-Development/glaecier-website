import type { CSSProperties } from "react";
import Link from "next/link";
import type { Dictionary } from "@/content/dictionaries";
import { pages } from "@/content/links";
import { media } from "@/content/media";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { Accordion } from "@/components/ui/Accordion";
import { FilmPanel } from "@/components/ui/FilmPanel";
import { buttonClass } from "@/components/ui/buttons";
import { Photo } from "@/components/ui/Photo";
import { SectionIntro } from "@/components/ui/SectionIntro";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Bring a Friend: how members bring a guest, from glaecier.com/baf. The guest ticket is bought in the Glaecier app on
 * arrival and billed to the member's account, so this page sells nothing: its actions explain the steps, open the
 * shared booking pop-up for Open Gus, or email the community team.
 */
export function BringAFriendPage({ t, locale }: { t: Dictionary; locale: Locale }) {
  const b = t.baf;
  const reveal = (step: number) => ({ "--d": `${0.25 + step * 0.12}s` }) as CSSProperties;
  const p = b.faq.printer;
  const printerMail = `mailto:${site.email}?subject=${encodeURIComponent(p.mailSubject)}&body=${encodeURIComponent(p.mailBody)}`;
  const mailLink = (text: string) =>
    text.split(site.email).flatMap((part, i) =>
      i === 0
        ? [part]
        : [
            <a key={i} href={`mailto:${site.email}`} className="text-ink underline underline-offset-4 hover:text-wood">
              {site.email}
            </a>,
            part,
          ],
    );

  return (
    <>
      {/* Hero: copy on Harbour Night beside the client's film (portrait 9:16, shown whole). From 1024 px the film is a full-height
          column in its own shape (never wider than half the screen) that stays in view while the copy beside it scrolls: title, key
          facts, the steps in brief and the choice between Bring a Friend and Open Gus. From 1760 px the comparison gets its own
          column, so it all fits one screen. Phones and tablets get the film first, then title, facts and link; the steps and the
          comparison follow as sections. data-hero keeps the header light over it. */}
      <section data-hero aria-labelledby="page-title" className="relative isolate grid bg-ink text-paper lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_min(56.25svh,50vw)]">
        <div className="relative h-[72svh] min-h-[28rem] lg:sticky lg:top-0 lg:col-start-2 lg:row-start-1 lg:h-svh lg:self-start">
          <FilmPanel
            film={{ src: `${base}/media/baf-film.mp4`, poster: `${base}/media/baf-film-poster.jpg` }}
            large={{ src: `${base}/media/baf-film-large.mp4`, poster: `${base}/media/baf-film-large-poster.jpg` }}
            className="absolute inset-0 overflow-hidden"
          />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink/60 via-ink/25 to-transparent" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent lg:hidden" />
        </div>
        {/* While the copy scrolls under the (still transparent) header, it fades out beneath it instead of running into the logo. */}
        <div aria-hidden="true" className="pointer-events-none sticky top-0 z-10 col-start-1 row-start-1 h-28 self-start bg-gradient-to-b from-ink from-70% to-transparent max-lg:hidden" />
        <div className="flex flex-col px-5 pt-2 pb-16 md:px-10 md:pb-20 lg:col-start-1 lg:row-start-1 lg:justify-between lg:gap-14 lg:pt-28 lg:pr-14 lg:pb-16 lg:pl-14 xl:pr-16 xl:pl-20 2xl:pl-24 roomy:pt-32">
          <div className="lg:max-w-[44rem]">
            <p className="eyebrow hero-reveal text-fog" style={reveal(0)}>
              {b.eyebrow}
            </p>
            <h1 id="page-title" className="hero-reveal mt-5 font-serif text-[3.25rem] leading-[0.98] font-light tracking-[-0.015em] sm:text-7xl lg:text-6xl roomy:text-8xl" style={reveal(1)}>
              {b.title}
            </h1>
            <p className="hero-reveal mt-6 font-serif text-2xl leading-snug text-paper/90 md:text-3xl lg:mt-5 lg:text-2xl roomy:mt-6 roomy:text-3xl" style={reveal(2)}>
              {b.subheading}
            </p>
            <p className="hero-reveal mt-3 max-w-md text-lg leading-relaxed text-paper/70" style={reveal(2)}>
              {b.intro}
            </p>
          </div>

          {/* One column up to 1760 px; wider, the facts run across and the steps and the comparison sit side by side. */}
          <div className="mt-10 flex flex-col gap-9 lg:mt-0 lg:max-w-[44rem] lg:gap-12 min-[110rem]:grid min-[110rem]:max-w-[78rem] min-[110rem]:grid-cols-2 min-[110rem]:items-start min-[110rem]:gap-x-20 min-[110rem]:gap-y-14">
            <div className="hero-reveal min-[110rem]:col-span-2" style={reveal(3)}>
              <dl className="grid grid-cols-3 divide-x divide-paper/15 border-y border-paper/15">
                {b.hero.facts.map((fact) => (
                  <div key={fact.label} className="py-5 pr-3 pl-3 first:pl-0 sm:pr-6 sm:pl-6 lg:py-5 lg:pr-4 lg:pl-4 xl:pr-6 xl:pl-6 roomy:py-6">
                    <dt className="text-[0.6875rem] font-medium tracking-[0.16em] text-fog uppercase">{fact.label}</dt>
                    <dd className="mt-2 font-serif text-xl leading-tight font-light sm:text-2xl lg:text-xl xl:text-2xl roomy:text-[1.75rem]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-fog">{b.hero.factsNote}</p>
            </div>

            <div className="hero-reveal" style={reveal(4)}>
              <div className="max-lg:hidden">
                <p className="eyebrow text-fog">{b.hero.stepsLabel}</p>
                <ol className="mt-4 border-t border-paper/15">
                  {b.hero.steps.map((step, i) => (
                    <li key={step} className="flex items-baseline gap-5 border-b border-paper/15 py-2.5 roomy:py-3">
                      <span className="w-6 font-serif text-lg text-paper/45 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-paper/85">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <a href="#how-it-works" className={buttonClass("text", "py-2 text-paper lg:mt-7")}>
                {b.heroCta}
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            {/* Bring a Friend or Open Gus, on hairlines: desktop only (phones and tablets get the section further down). */}
            <section aria-labelledby="baf-compare-hero" className="hero-reveal max-lg:hidden" style={reveal(5)}>
              <p className="eyebrow text-fog">{b.compare.eyebrow}</p>
              <h2 id="baf-compare-hero" className="mt-4 font-serif text-3xl leading-tight font-light roomy:text-4xl">
                {b.compare.heading}
              </h2>
              <div className="mt-7 grid grid-cols-2 divide-x divide-paper/15 border-y border-paper/15">
                <div className="py-7 pr-6">
                  <h3 className="font-serif text-2xl font-light">{b.compare.baf.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-paper/75">{b.compare.baf.body}</p>
                  <p className="eyebrow mt-5 text-fog">{b.compare.baf.meta}</p>
                </div>
                <div className="py-7 pl-6">
                  <h3 className="font-serif text-2xl font-light">{b.compare.gus.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-paper/75">{b.compare.gus.body}</p>
                  {/* A link to /book/: the shared booking pop-up opens it (BookingDialog). */}
                  <Link prefetch={false} href={pages.book(locale)} className={buttonClass("outline", "mt-6")}>
                    {b.compare.gus.cta}
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* How it works: three numbered steps, side by side from tablets up, stacked on phones. */}
      <section id="how-it-works" aria-labelledby="baf-steps" className="scroll-mt-8 bg-paper py-24 md:py-36">
        <div className="container-page">
          <SectionIntro eyebrow={b.steps.eyebrow} heading={b.steps.heading} headingId="baf-steps" className="max-w-3xl text-wood [&_h2]:text-ink" />
          <ol className="mt-14 grid gap-px bg-ink/15 md:mt-20 md:grid-cols-3">
            {b.steps.items.map((step, i) => (
              <li key={step.title} className="reveal bg-paper py-9 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0">
                <span className="font-serif text-6xl leading-none font-light text-wood/70 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-7 font-serif text-[1.75rem] leading-snug font-light">{step.title}</h3>
                <p className="mt-4 max-w-sm leading-relaxed text-stone">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Prices: two figures on hairlines, the peak hours beside them – information, not a shop. */}
      <section aria-labelledby="baf-prices" className="bg-sand/60 py-24 md:py-36">
        <div className="container-page grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <SectionIntro eyebrow={b.prices.eyebrow} heading={b.prices.heading} headingId="baf-prices" className="text-wood [&_h2]:text-ink" />
            <p className="reveal mt-6 max-w-sm text-lg leading-relaxed text-stone">{b.prices.body}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="reveal border-t border-ink/25">
              {[b.prices.offPeak, b.prices.peak].map((tier) => (
                <div key={tier.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink/20 py-7 md:py-8">
                  <dt>
                    <span className="block text-ink">{tier.label}</span>
                    <span className="mt-1 block text-sm text-stone">{tier.note}</span>
                  </dt>
                  <dd className="font-serif font-light">
                    <span className="text-5xl tabular-nums md:text-6xl">{tier.price}</span> <span className="text-lg text-stone">{b.prices.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="reveal mt-4 text-sm text-stone">{b.prices.per}</p>
            <div className="reveal mt-10">
              <p className="eyebrow text-wood">{b.prices.scheduleLabel}</p>
              <dl className="mt-4 max-w-md">
                {b.prices.schedule.map((row) => (
                  <div key={row.days} className="flex justify-between gap-6 border-b border-ink/15 py-2.5">
                    <dt className="text-ink">{row.days}</dt>
                    <dd className="text-ink tabular-nums">{row.times}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* The essentials, beside guests resting together between rounds. */}
      <section aria-labelledby="baf-rules" className="bg-paper py-24 md:py-36">
        <div className="container-page grid gap-y-14 lg:grid-cols-12 lg:items-center lg:gap-x-10">
          <Photo item={media.baf.together} locale={locale} sizes="(min-width: 1024px) 40vw, 100vw" effect="reveal" className="aspect-[4/5] sm:aspect-[5/4] lg:col-span-5 lg:aspect-[4/5]" />
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionIntro eyebrow={b.rules.eyebrow} heading={b.rules.heading} headingId="baf-rules" className="text-wood [&_h2]:text-ink" />
            <ul className="reveal mt-10 divide-y divide-ink/15 border-y border-ink/15">
              {b.rules.items.map((rule) => (
                <li key={rule} className="flex gap-5 py-4 leading-relaxed text-ink">
                  <span aria-hidden="true" className="mt-[0.8em] h-px w-4 shrink-0 bg-wood" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bring a Friend or Open Gus on phones and tablets (from 1024 px it is part of the hero), with the shared booking pop-up. */}
      <section aria-labelledby="baf-compare" className="bg-ink py-24 text-paper md:py-36 lg:hidden">
        <div className="container-page">
          <SectionIntro eyebrow={b.compare.eyebrow} heading={b.compare.heading} headingId="baf-compare" className="max-w-3xl text-fog [&_h2]:text-paper" />
          <div className="mt-14 grid gap-px bg-paper/15 md:mt-20 md:grid-cols-2">
            <div className="reveal bg-ink py-9 md:py-10 md:pr-12">
              <h3 className="font-serif text-4xl font-light">{b.compare.baf.title}</h3>
              <p className="mt-5 max-w-md leading-relaxed text-paper/80">{b.compare.baf.body}</p>
              <p className="eyebrow mt-8 text-fog">{b.compare.baf.meta}</p>
            </div>
            <div className="reveal bg-ink py-9 md:py-10 md:pl-12">
              <h3 className="font-serif text-4xl font-light">{b.compare.gus.title}</h3>
              <p className="mt-5 max-w-md leading-relaxed text-paper/80">{b.compare.gus.body}</p>
              {/* A link to /book/: the shared booking pop-up opens it (BookingDialog). */}
              <Link prefetch={false} href={pages.book(locale)} className={buttonClass("solid", "mt-8 max-sm:w-full")}>
                {b.compare.gus.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Questions, in the FAQ page's accordion style. */}
      <section aria-labelledby="baf-faq" className="bg-paper py-24 md:py-36">
        <div className="container-page grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4">
            <SectionIntro eyebrow={b.faq.eyebrow} heading={b.faq.heading} headingId="baf-faq" className="text-wood [&_h2]:text-ink" />
            <p className="reveal mt-6 text-sm text-stone">
              <Link prefetch={false} href={`${pages.faq(locale)}#what-is-bring-a-friend`} className="link-underline py-1 text-ink">
                {b.faq.more}
              </Link>
            </p>
          </div>
          <div className="lg:col-span-8">
            <Accordion
              items={[
                { id: "buy-a-ticket", q: b.faq.buy.q, a: b.faq.buy.a.map((x) => <p key={x}>{x}</p>) },
                { id: "two-friends", q: b.faq.two.q, a: b.faq.two.a.map((x) => <p key={x}>{x}</p>) },
                {
                  id: "members-gus",
                  q: b.faq.gus.q,
                  a: (
                    <>
                      {b.faq.gus.a.map((x) => (
                        <p key={x}>{x}</p>
                      ))}
                      <Link prefetch={false} href={pages.book(locale)} className={buttonClass("dark", "mt-4 max-sm:w-full")}>
                        {b.compare.gus.cta}
                      </Link>
                    </>
                  ),
                },
                {
                  id: "wristband-printer",
                  q: p.q,
                  a: (
                    <>
                      {p.a.map((x) => (
                        <p key={x}>{mailLink(x)}</p>
                      ))}
                      <ul className="list-disc space-y-1.5 pl-5 marker:text-warm-stone">
                        {p.list.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                      <p className="text-ink">{p.warning}</p>
                      <a href={printerMail} className={buttonClass("dark", "mt-4 max-sm:w-full")}>
                        {p.cta}
                      </a>
                    </>
                  ),
                },
                { id: "stay-together", q: b.faq.stay.q, a: b.faq.stay.a.map((x) => <p key={x}>{x}</p>) },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
