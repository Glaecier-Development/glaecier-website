"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import { publishedLocales, type Locale } from "@/i18n/config";
import { links, pages, type Page } from "@/content/links";
import { buttonClass, InternalAction } from "@/components/ui/buttons";
import { Wordmark } from "@/components/ui/Wordmark";

type NavItem = Dictionary["nav"]["items"][number];
// Only what the header needs, so the full dictionary isn't serialised into the client bundle.
export type HeaderText = Pick<Dictionary, "nav" | "prototype">;

/** Menu items with a page of their own; the rest (Visit & Directions, Private & Corporate Hire) are homepage sections. */
const itemPage: Record<string, (l: Locale) => string> = { book: pages.bookSessions, membership: pages.signup, "gift-card": pages.giftCard, faq: pages.faq };
const itemHref = (id: string, locale: Locale, page: Page) => itemPage[id]?.(locale) ?? (page === "home" ? `#${id}` : `${pages.home(locale)}#${id}`);

/** Where a sub-item points: Refshaleøen to its place on /signup/ (prices first, then the lobby form), the Havnegade
 *  waitlist straight to its form (in the booking pop-up), Bring a Friend to its page, the hire offers to homepage sections. */
const childHref = (parent: string, id: string, locale: Locale, home: string) =>
  id === "havnegade" ? links.signupHavnegade : id === "bring-a-friend" ? pages.bringAFriend(locale) : parent === "membership" ? `${pages.signup(locale)}#${id}` : `${home}#${id}`;

function LanguageSwitch({ t, locale, page, className = "" }: { t: HeaderText; locale: Locale; page: Page; className?: string }) {
  return (
    <div role="group" aria-label={t.nav.language.label} className={`eyebrow flex items-center gap-1.5 ${className}`}>
      {publishedLocales.map((l, i) => (
        <span key={l} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden="true" className="opacity-40">/</span>}
          <Link prefetch={false}
            href={pages[page](l)}
            hrefLang={l}
            lang={l}
            aria-current={l === locale ? "page" : undefined}
            className="py-2 opacity-55 transition-opacity hover:opacity-100 aria-[current=page]:opacity-100"
          >
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </div>
  );
}

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
// Photo beside the menu panel on wider screens (Villa Copenhagen-style split menu).
// The sauna stoves facing the harbour (client, 2026-11-20). Now a 1122 px copy (client, 2026-11-27).
const menuPhoto = `${base}/media/sauna-ovne-mod-havnen-1080.webp`;

/** One row in the menu: an uppercase link with a hairline below; items with children get a +/- toggle. */
function MenuRow({ item, href, base: home, locale, close }: { item: NavItem; href: string; base: string; locale: Locale; close: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="menu-item border-b border-ink/15">
      <div className="flex items-center">
        <Link prefetch={false} href={href} onClick={close} className="flex-1 py-4 text-lg tracking-[0.06em] uppercase transition-colors hover:text-wood md:py-5 md:text-xl">
          {item.label}
        </Link>
        {item.children.length > 0 && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`menu-${item.id}`}
            aria-label={item.label}
            onClick={() => setOpen((o) => !o)}
            className="relative -mr-2 size-11 shrink-0"
          >
            <span aria-hidden="true" className="absolute top-1/2 left-1/2 h-[1.5px] w-6 -translate-1/2 bg-current" />
            <span aria-hidden="true" className={`absolute top-1/2 left-1/2 h-6 w-[1.5px] -translate-1/2 bg-current transition-transform duration-300 ease-calm ${open ? "scale-y-0" : ""}`} />
          </button>
        )}
      </div>
      {item.children.length > 0 && (
        <ul id={`menu-${item.id}`} hidden={!open} className="pb-4">
          {item.children.map((child) => (
            <li key={child.id}>
              <Link prefetch={false} href={childHref(item.id, child.id, locale, home)} onClick={close} className="block py-2 pl-4 text-base text-stone transition-colors hover:text-ink">
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function SiteHeader({ t, locale, page = "home" }: { t: HeaderText; locale: Locale; page?: Page }) {
  const [solid, setSolid] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // Transparent over the full-screen hero film; the light header takes over just before the hero ends.
    const onScroll = () => {
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      // 128 > the 96px scroll-padding, so an in-page jump from the hero to the next section lands on the light header.
      // Pages without a photo hero (e.g. the cookie policy) get the light header straight away.
      setSolid(hero ? window.scrollY > hero.offsetHeight - 128 : true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // The header instance survives client-side navigation between pages: close the menu and re-measure the new hero.
    dialog.current?.close();
    return () => window.removeEventListener("scroll", onScroll);
  }, [page]);

  const close = () => dialog.current?.close();
  // Logo and menu "Home" while already home: Next won't navigate to the same URL, so go back up to the hero ourselves
  // (and drop any #section from the address). From other pages the link navigates and the new page opens at the top.
  const toHero = (e: MouseEvent) => {
    if (page !== "home") return;
    e.preventDefault();
    history.replaceState(history.state, "", location.pathname);
    scrollTo({ top: 0 });
  };
  const home = page === "home" ? "" : pages.home(locale);
  const showLogo = page !== "home" || solid;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-700 ease-calm ${
        solid ? "bg-paper/92 text-ink shadow-[0_1px_0_rgb(28_27_25/0.08)] backdrop-blur-md" : "text-paper"
      }`}
    >
      <p className={`px-5 py-1 text-center text-[0.6875rem] tracking-wide transition-colors duration-700 ${solid ? "bg-sand/80" : "bg-ink/40"}`}>
        <span className="sm:hidden">{t.prototype.bannerShort}</span>
        <span className="max-sm:hidden">{t.prototype.banner}</span>
      </p>

      {/* Villa-style bar: menu icon left, Book right. On the homepage the logo sits large in the hero, so the small one
          only appears once the light header takes over (and on the other pages). */}
      <div className="relative flex h-16 items-center justify-between px-4 md:px-6 lg:h-20">
        <button
          type="button"
          className="-ml-1 flex size-11 items-center justify-center"
          aria-haspopup="dialog"
          aria-controls="site-menu"
          aria-label={t.nav.menu}
          onClick={() => dialog.current?.showModal()}
        >
          <span aria-hidden="true" className="flex w-8 flex-col gap-[7px]">
            <span className="h-[2px] bg-current" />
            <span className="h-[2px] bg-current" />
          </span>
        </button>

        <Link prefetch={false}
          href={`/${locale}`}
          onClick={toHero}
          aria-label={t.nav.home}
          className={`absolute left-1/2 -translate-x-1/2 transition-opacity duration-500 ease-calm ${showLogo ? "opacity-100" : "pointer-events-none opacity-0"}`}
          tabIndex={showLogo ? undefined : -1}
        >
          <Wordmark className="h-5 sm:h-6" />
        </Link>

        {/* Log in and FAQ as quiet text links beside the Book pill, so the pill stays the one primary action. On phones there
            is room for FAQ only (Log in is at the top of the menu); under 360 px FAQ would run into the centred logo, so
            there it lives only in the menu. py-3 on phones gives the short word a 44 px tap target. */}
        <div className="flex items-center gap-4 sm:gap-6">
          <a href={links.memberLogin} className={buttonClass("text", "max-sm:hidden")}>
            {t.nav.login}
          </a>
          <InternalAction href={pages.faq(locale)} current={page === "faq"} variant="text" className="max-[359px]:hidden max-sm:py-3">
            {t.nav.items.find((i) => i.id === "faq")?.label}
          </InternalAction>
          <InternalAction href={pages.bookSessions(locale)} current={page === "book"} variant={solid ? "pillDark" : "pillLight"}>
            {t.nav.book}
          </InternalAction>
        </div>
      </div>

      <dialog
        id="site-menu"
        ref={dialog}
        aria-label={t.nav.label}
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-ink backdrop:bg-ink/55"
      >
        <div className="flex h-full">
          <div className="menu-panel flex h-full w-full flex-col overflow-y-auto bg-paper px-5 pb-8 sm:px-8 md:w-[32rem] md:shrink-0 md:px-10">
            <div className="flex h-16 shrink-0 items-center justify-between lg:h-20">
              <button type="button" onClick={close} aria-label={t.nav.close} className="-ml-2 flex size-11 items-center justify-center" autoFocus>
                <span aria-hidden="true" className="relative block size-7">
                  <span className="absolute top-1/2 left-0 h-[2px] w-full rotate-45 bg-current" />
                  <span className="absolute top-1/2 left-0 h-[2px] w-full -rotate-45 bg-current" />
                </span>
              </button>
              <Wordmark className="h-5 sm:h-6" />
              {/* Member login first in sight on every screen, apart from the membership sign-up further down. */}
              <a href={links.memberLogin} className={buttonClass("text", "py-3")}>
                {t.nav.login}
              </a>
            </div>

            <nav aria-label={t.nav.label} className="mt-6 md:mt-10">
              <ul className="border-t border-ink/15">
                <li className="menu-item border-b border-ink/15">
                  <Link
                    prefetch={false}
                    href={`/${locale}`}
                    onClick={(e) => {
                      close();
                      toHero(e);
                    }}
                    className="block py-4 text-lg tracking-[0.06em] uppercase transition-colors hover:text-wood md:py-5 md:text-xl">
                    {t.nav.homeLabel}
                  </Link>
                </li>
                {t.nav.items.map((item) => (
                  <MenuRow key={item.id} item={item} href={itemHref(item.id, locale, page)} base={home} locale={locale} close={close} />
                ))}
              </ul>
            </nav>

            <div className="mt-auto space-y-6 pt-10">
              <div className="flex flex-wrap gap-3">
                <InternalAction href={pages.bookSessions(locale)} variant="dark">
                  {t.nav.items[0].label}
                </InternalAction>
              </div>
              {/* Contact, Villa-style: label left, value right. */}
              <dl className="space-y-3 border-t border-ink/15 pt-5 text-sm">
                <div className="flex justify-between gap-6">
                  <dt className="eyebrow pt-0.5 text-stone">{t.nav.contact.address}</dt>
                  <dd className="text-right uppercase">
                    <a href={links.directions} target="_blank" rel="noopener noreferrer" className="hover:text-wood">
                      {site.address.street}
                      <br />
                      {t.nav.contact.city}
                      <span className="sr-only"> {t.nav.newTab}</span>
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="eyebrow pt-0.5 text-stone">{t.nav.contact.email}</dt>
                  <dd className="text-right">
                    <a href={`mailto:${site.email}`} className="hover:text-wood">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="eyebrow pt-0.5 text-stone">{t.nav.contact.instagram}</dt>
                  <dd className="text-right">
                    <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-wood">
                      {site.instagram.handle}
                      <span className="sr-only"> {t.nav.newTab}</span>
                    </a>
                  </dd>
                </div>
              </dl>
              {/* Hidden while only English is published. */}
              {publishedLocales.length > 1 && (
                <div className="flex justify-end border-t border-ink/15 pt-4 text-sm text-stone">
                  <LanguageSwitch t={t} locale={locale} page={page} />
                </div>
              )}
            </div>
          </div>
          {/* Clicking the photo closes the menu, like clicking outside it. */}
          <div aria-hidden="true" onClick={close} className="menu-photo relative hidden flex-1 cursor-pointer md:block">
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative, pre-sized static file */}
            <img src={menuPhoto} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </dialog>
    </header>
  );
}
