import { getImageProps } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { getMedia, media, type MediaItem } from "@/content/media";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { pages } from "@/content/links";
import { InternalAction } from "@/components/ui/buttons";
import { Wordmark } from "@/components/ui/Wordmark";
import { ScrollCue } from "@/components/ui/ScrollCue";
import { HeroFilm } from "./HeroFilm";
import { HeroSwitcher } from "./HeroSwitcher";

type Props = { t: Dictionary; locale: Locale };

/** Full-screen art-directed photo (separate desktop/mobile crops) with content laid over it. */
function HeroFrame({ desktop, mobile, locale, scrim, children }: { desktop: MediaItem; mobile: MediaItem; locale: Locale; scrim: string; children: ReactNode }) {
  const d = getMedia(desktop);
  const m = getMedia(mobile);
  const common = { alt: desktop.alt[locale], sizes: "100vw", fetchPriority: "high" as const, loading: "eager" as const };
  const { props: { srcSet: desktopSet } } = getImageProps({ ...common, src: d.src, width: d.width, height: d.height });
  const { props: { srcSet: mobileSet, ...img } } = getImageProps({ ...common, src: m.src, width: m.width, height: m.height });

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex h-svh min-h-[36rem] items-end overflow-hidden bg-ink text-paper">
      <picture>
        <source media="(min-width: 768px)" srcSet={desktopSet} />
        <source srcSet={mobileSet} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- art-directed <picture> per Next docs; alt comes from getImageProps */}
        <img
          {...img}
          className="hero-image absolute inset-0 -z-10 h-full w-full object-cover [object-position:var(--pos-m)] md:[object-position:var(--pos-d)]"
          style={{ "--pos-m": mobile.position, "--pos-d": desktop.position } as CSSProperties}
        />
      </picture>
      {/* Scrims only where text sits: the header band and the copy area. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-ink/45 to-transparent" />
      <div aria-hidden="true" className={`absolute inset-0 -z-10 ${scrim}`} />
      {children}
    </section>
  );
}

function Title() {
  return (
    <h1 id="hero-title">
      <span className="sr-only">Glaecier</span>
      <Wordmark className="w-full" />
    </h1>
  );
}

/** Option A – Golden hour: centred, warm, almost no text. */
function HeroGolden({ t, locale }: Props) {
  const { desktop, mobile } = media.heroes.a;
  return (
    <HeroFrame desktop={desktop} mobile={mobile} locale={locale} scrim="bg-gradient-to-t from-ink/60 via-ink/10 via-45% to-transparent">
      <div className="hero-copy container-page flex flex-col items-center pb-14 text-center md:pb-20">
        <div className="w-[min(80vw,46rem)]">
          <Title />
        </div>
        <p className="eyebrow mt-8 text-paper/90">{t.hero.line}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-4">
          <InternalAction href={pages.signup(locale)} variant="text">
            {t.hero.primary}
          </InternalAction>
          <InternalAction href={pages.bookSessions(locale)} variant="text">
            {t.hero.secondary}
          </InternalAction>
        </div>
      </div>
    </HeroFrame>
  );
}

/** Option B – Architectural Nordic: asymmetric, the deck and pergola carry the frame. */
function HeroNordic({ t, locale }: Props) {
  const { desktop, mobile } = media.heroes.b;
  return (
    <HeroFrame desktop={desktop} mobile={mobile} locale={locale} scrim="bg-gradient-to-t from-ink/55 via-ink/5 via-40% to-transparent">
      <div className="hero-copy container-page grid gap-10 pb-12 md:grid-cols-12 md:items-end md:pb-16">
        <div className="md:col-span-8 lg:col-span-7">
          <Title />
        </div>
        <div className="md:col-span-4 md:col-start-9 md:pb-3 lg:col-span-3 lg:col-start-10">
          <p className="max-w-xs font-serif text-xl leading-snug font-light md:text-2xl">{t.hero.line}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <InternalAction href={pages.signup(locale)} variant="solid">
              {t.hero.primary}
            </InternalAction>
            <InternalAction href={pages.bookSessions(locale)} variant="outline">
              {t.hero.secondary}
            </InternalAction>
          </div>
        </div>
      </div>
    </HeroFrame>
  );
}

/**
 * Film hero (Refinement 05): the GLAECIER intro film, full-bleed on every screen – no frames, panels or borders.
 * Copy sits lower-left over a soft gradient that is strongest behind the text and clears towards the top right, so
 * the footage stays the main attraction. Source: "Glacier intro Final 1", 62.0–66.0 s + 67.48–89.8 s (26.3 s; the
 * pool-signage shot is cut) with the burned-in subtitle band cropped off; see docs/refinement-05.md.
 */
function HeroVideo({ t, locale }: Props) {
  const v = t.hero.video;
  const reveal = (step: number) => ({ "--d": `${0.3 + step * 0.12}s` }) as CSSProperties;
  // A soft shadow keeps white type legible on the film's brightest, overcast frames.
  const shadow = "[text-shadow:0_1px_12px_rgb(0_0_0/0.55)]";
  return (
    <section data-hero aria-labelledby="hero-title" className="hero-film relative isolate flex min-h-[34rem] flex-col items-center overflow-hidden bg-ink text-paper">
      <HeroFilm />
      {/* Villa Copenhagen-style: an even, gentle darkening so the centred logo reads on every frame of the film, a
          deeper band behind the copy and actions, and the header band at the top. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/30" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_45%_at_50%_58%,rgb(28_27_25/0.5),transparent)]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/50 to-transparent" />

      {/* Who we are, the guest's way in (no membership needed) and the member's way in – all in the first screen. Centred
          by its auto margins in the space above the scroll cue. */}
      <div className="my-auto flex flex-col items-center px-6 pt-20 text-center">
        <div className="hero-reveal w-[min(56vw,18rem)] drop-shadow-[0_2px_24px_rgb(0_0_0/0.35)] md:w-[min(28vw,22rem)]" style={reveal(0)}>
          <Title />
        </div>
        <p className={`hero-reveal mt-5 max-w-md font-serif text-2xl leading-snug font-light text-balance md:mt-6 md:text-3xl ${shadow}`} style={reveal(1)}>
          {v.positioning}
        </p>
        <div className="hero-reveal mt-8 flex w-full max-w-xs flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-start" style={reveal(2)}>
          <div className="flex flex-col items-center gap-2">
            <InternalAction href={pages.bookSessions(locale)} variant="solid" className="w-full">
              {v.book}
            </InternalAction>
            <p className={`text-sm text-paper ${shadow}`}>{v.noMembership}</p>
          </div>
          <InternalAction href={pages.signup(locale)} variant="outline" className="bg-ink/20 backdrop-blur-sm">
            {v.membership}
          </InternalAction>
        </div>
        <p className={`hero-reveal mt-5 max-w-sm text-sm leading-relaxed text-paper/90 ${shadow}`} style={reveal(3)}>
          {v.pool}
        </p>
      </div>
      <ScrollCue href="#welcome" label={v.scroll} />
    </section>
  );
}

export function Hero(props: Props) {
  const variants = { video: <HeroVideo {...props} />, b: <HeroNordic {...props} />, a: <HeroGolden {...props} /> };
  // Development only: compare the heroes. Production renders the chosen one without a switcher.
  if (process.env.NODE_ENV === "development") {
    return <HeroSwitcher initial={site.heroVariant} labels={props.t.hero.switcher} variants={variants} />;
  }
  return variants[site.heroVariant];
}
