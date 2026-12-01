import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { fetchOpenHours } from "@/lib/open-hours";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FaqPage } from "@/components/pages/FaqPage";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMetadata(lang, { ...getDictionary(lang).faq.meta, path: "faq/" });
}

export default async function Faq({ params }: Props) {
  const locale = (await params).lang as Locale;
  const t = getDictionary(locale);
  // Same as the footer: the API at build time, site.hours only if it was unreachable then (refreshed in the browser).
  const hours = (await fetchOpenHours()) ?? site.hours.map(([open, close]) => ({ open, close, closed: false }));
  return (
    <>
      <SiteHeader t={{ nav: t.nav, prototype: t.prototype }} locale={locale} page="faq" />
      <main id="main">
        <FaqPage t={t} locale={locale} hours={hours} />
      </main>
      <SiteFooter t={t} locale={locale} page="faq" />
    </>
  );
}
