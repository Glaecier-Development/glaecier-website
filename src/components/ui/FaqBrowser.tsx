"use client";

import Link from "next/link";
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { faq, popularFaq, type FaqBlock, type FaqItem } from "@/content/faq";
import { links, pages } from "@/content/links";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { buildIndex, search, words } from "@/lib/faq-search";
import type { DayHours } from "@/lib/open-hours";
import { buttonClass } from "@/components/ui/buttons";
import { OpeningHours } from "@/components/ui/OpeningHours";

type Text = Dictionary["faq"];
type Item = FaqItem & { category: string };

const items: Item[] = faq.flatMap((c) => c.items.map((i) => ({ ...i, category: c.title })));
const byId = new Map(items.map((i) => [i.id, i]));
/** Answer as plain text, for the search index and the result snippets. */
const plain = (blocks: FaqBlock[]) =>
  blocks
    .map((b) => (typeof b === "string" ? b : "list" in b ? b.list.join(" ") : "heading" in b ? b.heading : ""))
    .join(" ")
    .replace(/\*\*|\*/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const index = buildIndex(items.map((i) => ({ id: i.id, question: i.q, text: plain(i.a), category: i.category, keywords: i.keywords })));

/** Wraps the words a search matched in <mark>. */
function marked(text: string, marks?: Set<string>): ReactNode {
  if (!marks?.size) return text;
  return text.split(/([\p{L}\p{N}]+)/u).map((part, i) =>
    marks.has(words(part)[0] ?? "") ? (
      <mark key={i} className="rounded-[2px] bg-golden-hour/35 text-ink">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** Renders the answer markup (see src/content/faq.ts): **bold**, *italic*, [text](href) and the site's email. */
function Inline({ text, locale, newTab, marks }: { text: string; locale: Locale; newTab: string; marks?: Set<string> }) {
  const out: ReactNode[] = [];
  const re = /\*\*([\s\S]+?)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)|(community@glaecier\.com)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push(marked(text.slice(last, m.index), marks));
    const key = m.index;
    if (m[1] !== undefined)
      out.push(
        <strong key={key} className="font-medium text-ink">
          <Inline text={m[1]} locale={locale} newTab={newTab} marks={marks} />
        </strong>,
      );
    else if (m[2] !== undefined) out.push(<em key={key}>{marked(m[2], marks)}</em>);
    else if (m[5] !== undefined)
      out.push(
        <a key={key} href={`mailto:${site.email}`} className="text-ink underline underline-offset-4 hover:text-wood">
          {m[5]}
        </a>,
      );
    else {
      const [label, href] = [m[3], m[4]];
      const cls = "text-ink underline underline-offset-4 hover:text-wood";
      // page:book, page:baf and page:signup are pages of this site.
      if (href.startsWith("page:"))
        out.push(
          <Link key={key} prefetch={false} href={href === "page:book" ? pages.bookSessions(locale) : href === "page:baf" ? pages.bringAFriend(locale) : pages.signup(locale)} className={cls}>
            {marked(label, marks)}
          </Link>,
        );
      else
        out.push(
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
            {marked(label, marks)}
            <span className="sr-only"> {newTab}</span>
          </a>,
        );
    }
    last = key + m[0].length;
  }
  if (last < text.length) out.push(marked(text.slice(last), marks));
  return out.map((node, i) => (typeof node === "string" ? <Fragment key={`t${i}`}>{node}</Fragment> : <Fragment key={`n${i}`}>{node}</Fragment>));
}

/** An answer's blocks (see src/content/faq.ts), shared by the FAQ page and the concierge. */
export function FaqBlocks({
  blocks,
  locale,
  newTab,
  marks,
  hours,
  days,
  closed,
  className,
}: {
  blocks: FaqBlock[];
  locale: Locale;
  newTab: string;
  marks?: Set<string>;
  hours: DayHours[];
  days: readonly string[];
  closed: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {blocks.map((b, i) =>
        typeof b === "string" ? (
          <p key={i} className="whitespace-pre-line">
            <Inline text={b} locale={locale} newTab={newTab} marks={marks} />
          </p>
        ) : "list" in b ? (
          <ul key={i} className="list-disc space-y-2 pl-5 marker:text-warm-stone">
            {b.list.map((li) => (
              <li key={li}>
                <Inline text={li} locale={locale} newTab={newTab} marks={marks} />
              </li>
            ))}
          </ul>
        ) : "heading" in b ? (
          <h4 key={i} className="eyebrow pt-2 text-wood">
            {b.heading}
          </h4>
        ) : (
          <OpeningHours key={i} initial={hours} days={days} closed={closed} className="max-w-sm text-ink" rowClassName="border-ink/15" />
        ),
      )}
    </div>
  );
}

/** A short excerpt around the first matched word of an answer, shown under search results. */
function snippet(text: string, marks: Set<string>) {
  const tokens = text.split(/([\p{L}\p{N}]+)/u);
  let pos = 0;
  for (const t of tokens) {
    if (marks.has(words(t)[0] ?? "")) break;
    pos += t.length;
  }
  if (pos >= text.length) return text.slice(0, 150) + (text.length > 150 ? "…" : "");
  const start = Math.max(0, text.lastIndexOf(" ", Math.max(0, pos - 50)));
  return (start > 0 ? "…" : "") + text.slice(start, start + 160).trim() + (start + 160 < text.length ? "…" : "");
}

/**
 * The FAQ: a search field straight under the hero (instant, typo-tolerant, in the browser only), hand-picked shortcuts,
 * topics (sticky on the left on large screens, a sideways row on phones) and native <details> answers that open
 * smoothly where the browser can animate them. Every question has a stable #id: opening a link to it (on load, from a
 * shortcut or related link, or with back/forward) opens that answer below the header. Booking and sign-up actions are
 * plain links into the shared pop-up (BookingDialog), so no booking or membership logic lives here.
 */
export function FaqBrowser({ t, locale, hours, days, closed, newTab }: { t: Text; locale: Locale; hours: DayHours[]; days: readonly string[]; closed: string; newTab: string }) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<{ id: string; ok: boolean } | null>(null);
  // A new object per request, so asking for the same question again (e.g. a second click) opens it again.
  const [target, setTarget] = useState<{ id: string } | null>(null);
  const [activeTopic, setActiveTopic] = useState(faq[0].id);
  const handled = useRef<{ id: string } | null>(null);
  const topicRow = useRef<HTMLUListElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const hits = useMemo(() => (query.trim() ? search(index, query) : null), [query]);

  // A question in the address (on load, from a shortcut or related link, or with back/forward) becomes the target. The
  // search is cleared so the full list is shown, then the next effect opens it.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!byId.has(id)) return;
      setQuery("");
      setTarget({ id });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  // Open the target and scroll it below the sticky header (scroll-padding plus the answer's scroll margin).
  useEffect(() => {
    if (!target || hits || handled.current === target) return;
    handled.current = target;
    const el = document.getElementById(target.id);
    if (el instanceof HTMLDetailsElement) {
      el.open = true;
      requestAnimationFrame(() => el.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
    }
  }, [target, hits]);

  // Mark the topic being read in the topic list (the band just under the header decides).
  useEffect(() => {
    if (hits) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiveTopic(e.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    for (const c of faq) {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [hits]);

  // On phones and tablets the topics are a sideways row: keep the current one in view.
  useEffect(() => {
    const row = topicRow.current;
    const link = row?.querySelector<HTMLElement>(`a[href="#${activeTopic}"]`);
    if (!row || !link || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: link.offsetLeft - 20, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [activeTopic]);

  const copy = async (id: string) => {
    const url = `${location.origin}${location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied({ id, ok: true });
    } catch {
      // No clipboard access (old browser or blocked): put the link in the address bar instead.
      history.replaceState(history.state, "", `#${id}`);
      setCopied({ id, ok: false });
    }
    setTimeout(() => setCopied((c) => (c?.id === id ? null : c)), 2500);
  };

  // Join the lobby and Join the Havnegade waitlist open in the shared pop-up (BookingDialog); Contact opens the visitor's mail
  // app. Book is a site page, so it goes through Link, which adds the Pages base path (a plain <a> would 404 there in
  // a new tab or without JavaScript).
  const actionHref = { lobby: links.signupRefshaleoen, havnegade: links.signupHavnegade, contact: `mailto:${site.email}` };
  const action = (a: NonNullable<FaqItem["action"]>) =>
    a === "book" ? (
      <Link prefetch={false} href={pages.bookSessions(locale)} className={buttonClass("dark", "max-sm:w-full")}>
        {t.actions.book}
      </Link>
    ) : (
      <a href={actionHref[a]} className={buttonClass("dark", "max-sm:w-full")}>
        {t.actions[a]}
      </a>
    );

  const answer = (item: Item, marks?: Set<string>) => {
    const snip = marks ? snippet(plain(item.a), marks) : null;
    return (
      <details key={item.id} id={item.id} className="faq-item group -mx-5 scroll-mt-14 border-b border-ink/15 px-5 transition-colors duration-500 open:bg-sand/45 md:-mx-8 md:px-8 lg:scroll-mt-8">
        {/* summary allows phrasing content plus one heading, so the parts are placed with a grid, not wrapper divs. */}
        <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] gap-x-6 py-6 focus-visible:outline-offset-4 md:py-7 [&::-webkit-details-marker]:hidden">
          {marks && <span className="eyebrow col-start-1 mb-2 block text-wood">{item.category}</span>}
          <h3 className="col-start-1 font-serif text-[1.625rem] leading-snug transition-colors group-hover:text-wood md:text-[1.875rem]">{marked(item.q, marks)}</h3>
          {snip && <span className="col-start-1 mt-2 block text-sm leading-relaxed text-stone group-open:hidden">{marked(snip, marks)}</span>}
          {/* Plus; the upright bar turns flat when open, leaving a minus. */}
          <span aria-hidden="true" className="relative col-start-2 row-span-3 row-start-1 mt-3 block size-4 self-start text-ink">
            <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
            <span className="absolute top-0 left-1/2 h-4 w-px bg-current transition-transform duration-500 ease-calm group-open:rotate-90 motion-reduce:transition-none" />
          </span>
        </summary>
        <div className="max-w-2xl pb-10 text-[0.9375rem] leading-[1.8] text-stone md:text-base">
          <FaqBlocks blocks={item.a} locale={locale} newTab={newTab} marks={marks} hours={hours} days={days} closed={closed} className="space-y-4" />

          {item.action && <div className="mt-8">{action(item.action)}</div>}

          <div className="mt-10 flex flex-col gap-8 border-t border-ink/10 pt-6 sm:flex-row sm:items-start sm:justify-between">
            <nav aria-label={`${t.related}: ${item.q}`}>
              <p className="eyebrow text-wood">{t.related}</p>
              <ul className="mt-3 space-y-2">
                {item.related.map((id) => (
                  <li key={id}>
                    <a href={`#${id}`} className="link-underline text-ink">
                      {byId.get(id)?.q}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="shrink-0">
              <button type="button" onClick={() => copy(item.id)} className="link-underline eyebrow cursor-pointer py-1 text-stone hover:text-ink">
                {t.copy}
              </button>
              <p aria-live="polite" className="mt-1 text-xs text-stone">
                {copied?.id === item.id ? (copied.ok ? t.copied : t.copyFailed) : ""}
              </p>
            </div>
          </div>
        </div>
      </details>
    );
  };

  const count = hits?.length ?? 0;
  return (
    <>
      {/* Search first: the main way in, straight under the hero. */}
      <section aria-label={t.search.label} className="container-page pt-12 md:pt-16">
        <form role="search" onSubmit={(e) => e.preventDefault()} className="max-w-3xl">
          <label htmlFor="faq-search" className="eyebrow text-wood">
            {t.search.label}
          </label>
          <div className="relative mt-4 border border-ink/20 bg-paper transition-colors focus-within:border-ink focus-within:shadow-[0_0_0_1px_var(--color-ink)] hover:border-ink/45">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-stone" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5L20 20" />
            </svg>
            <input
              ref={input}
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setQuery("")}
              placeholder={t.search.placeholder}
              autoComplete="off"
              spellCheck={false}
              aria-describedby="faq-search-status"
              className="block h-16 w-full border-0 bg-transparent pr-14 pl-14 font-serif text-xl text-ink outline-none placeholder:text-stone/70 md:h-[4.5rem] md:text-2xl [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
                aria-label={t.search.clear}
                className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 cursor-pointer place-items-center text-stone hover:text-ink"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            )}
          </div>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm">
            <p id="faq-search-status" aria-live="polite" className="text-stone empty:hidden">
              {hits && (count === 1 ? t.search.one : t.search.results.replace("{n}", String(count)))}
            </p>
            {!hits && <span className="text-stone">{t.search.try}</span>}
            {!hits &&
              t.search.suggestions.map((s) => (
                <button key={s} type="button" onClick={() => setQuery(s)} className="link-underline cursor-pointer py-1 text-ink">
                  {s}
                </button>
              ))}
          </div>
        </form>

        {/* Shortcuts that open an answer on this page (hand-picked, not a ranking). */}
        {!hits && (
          <nav aria-labelledby="faq-popular" className="mt-14 md:mt-16">
            <h2 id="faq-popular" className="eyebrow text-wood">
              {t.popular}
            </h2>
            <ul className="mt-4 grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-10">
              {popularFaq.map((p) => (
                <li key={p.id} className="border-b border-ink/15">
                  <a href={`#${p.id}`} className="group flex items-center justify-between gap-4 py-4 text-ink">
                    <span className="font-serif text-xl leading-snug transition-colors group-hover:text-wood">{p.label}</span>
                    {/* An SVG, not the ↓ character: some systems draw that as a coloured emoji. */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="size-4 shrink-0 text-stone transition-transform duration-500 ease-calm group-hover:translate-y-0.5 motion-reduce:transition-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M12 5v14M6 13l6 6 6-6" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </section>

      <div className="container-page grid gap-y-10 pt-16 pb-24 md:pt-20 md:pb-32 lg:grid-cols-12 lg:gap-x-10">
        {/* Topics: a sticky list beside the answers on large screens; on phones and tablets a sideways row that stays
            under the header (89 px there) while you read. The current topic is marked; a click marks it at once. */}
        {!hits && (
          <nav
            aria-label={t.topics}
            className="sticky top-[89px] z-20 -mx-5 min-w-0 border-b border-ink/10 bg-paper/95 px-5 backdrop-blur-md md:-mx-10 md:px-10 lg:top-32 lg:col-span-3 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none"
          >
            <p className="eyebrow hidden text-wood lg:block">{t.topics}</p>
            <ul ref={topicRow} className="flex snap-x gap-x-6 overflow-x-auto [scrollbar-width:none] lg:mt-5 lg:block lg:space-y-0.5 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
              {faq.map((c) => (
                <li key={c.id} className="shrink-0 snap-start">
                  <a
                    href={`#${c.id}`}
                    onClick={() => setActiveTopic(c.id)}
                    aria-current={activeTopic === c.id ? "true" : undefined}
                    className="relative block border-b border-transparent py-3.5 text-sm whitespace-nowrap text-stone transition-[color,border-color,padding] duration-500 ease-calm hover:text-ink aria-[current=true]:border-ink aria-[current=true]:text-ink lg:border-0 lg:py-1.5 lg:text-[0.9375rem] lg:whitespace-normal lg:before:absolute lg:before:top-1/2 lg:before:left-0 lg:before:h-px lg:before:w-0 lg:before:bg-ink lg:before:transition-[width] lg:before:duration-500 lg:aria-[current=true]:pl-5 lg:aria-[current=true]:before:w-3 motion-reduce:transition-none motion-reduce:before:transition-none"
                  >
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className={`min-w-0 ${hits ? "lg:col-span-9 lg:col-start-4" : "lg:col-span-9"}`}>
          {hits ? (
            count ? (
              <div className="border-t border-ink/15">{hits.map((h) => answer(byId.get(h.id)!, h.words))}</div>
            ) : (
              <div className="border-t border-ink/15 pt-12">
                <p className="font-serif text-3xl leading-snug md:text-4xl">{t.search.emptyTitle.replace("{q}", query.trim())}</p>
                <p className="mt-4 max-w-md leading-relaxed text-stone">{t.search.emptyBody}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a href={`mailto:${site.email}`} className={buttonClass("dark", "max-sm:w-full")}>
                    {t.actions.contact}
                  </a>
                  <button type="button" onClick={() => setQuery("")} className="link-underline cursor-pointer py-1 text-sm text-ink">
                    {t.search.clear}
                  </button>
                </div>
              </div>
            )
          ) : (
            faq.map((c, i) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className={`scroll-mt-14 lg:scroll-mt-8 ${i ? "mt-24 md:mt-32" : ""}`}>
                <p aria-hidden="true" className="eyebrow text-wood tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 id={`${c.id}-title`} className="mt-3 font-serif text-4xl leading-[1.05] tracking-[-0.01em] md:text-5xl">
                  {c.title}
                </h2>
                <div className="mt-8 border-t border-ink/15">{c.items.map((it) => answer({ ...it, category: c.title }))}</div>
              </section>
            ))
          )}
        </div>
      </div>
    </>
  );
}
