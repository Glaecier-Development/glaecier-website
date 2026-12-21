"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { links, pages } from "@/content/links";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { faqIdOf, forFaq, menu, moreOf, parseAiReply, questionOf, replies, summaryOf, type ActionId, type AiReply, type MenuId, type Reply } from "@/lib/concierge";
import type { DayHours } from "@/lib/open-hours";
import { buttonClass } from "@/components/ui/buttons";
import { OpeningHours } from "@/components/ui/OpeningHours";

type Text = Dictionary["concierge"];
type NewMsg = { role: "user"; text: string } | { role: "bot"; reply: Reply; ai?: AiReply };
type Msg = NewMsg & { id: number };

const quick: MenuId[] = ["open-gus", "membership", "member", "visit"];
/** Actions that open the shared sign-up pop-up (BookingDialog): the chat steps aside for it. */
const dialogActions = new Set<ActionId>(["lobby", "havnegade"]);
/** How the chat steps aside for an action: for the pop-up, always for the booking page, for other pages only on phones. */
const asideFor = (id: ActionId | "faq") => (dialogActions.has(id as ActionId) ? "dialog" : id === "book" ? "leave" : "page");
/** Phase 2: the serverless AI backend (worker/). Unset – the default – means deterministic answers only. */
const api = process.env.NEXT_PUBLIC_CONCIERGE_API;

/** Asks the AI backend – only the question, no history or personal data – and checks the reply again here. */
async function askAi(question: string, locale: Locale): Promise<AiReply | null> {
  if (!api) return null;
  try {
    const res = await fetch(api, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question, locale }), signal: AbortSignal.timeout(15000) });
    return res.ok ? parseAiReply(await res.json()) : null;
  } catch {
    return null;
  }
}

/**
 * The digital concierge: a discreet button bottom-right that opens a chat panel (full screen on phones). It never opens
 * by itself and hides while the booking calendar is on screen. Answers come from src/lib/concierge.ts – short approved
 * answers linked to the full FAQ answer, live opening hours and the live calendar – and every action is an ordinary
 * link into the site or Glaecier's official systems, so sign-up opens in the shared pop-up (BookingDialog) and Book on the booking page,
 * with the chat minimised behind it. Nothing is stored: the conversation lives in memory and is gone on reload.
 */
export function Concierge({ t, locale, hours, days, closed, newTab }: { t: Text; locale: Locale; hours: DayHours[]; days: readonly string[]; closed: string; newTab: string }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [calendarInView, setCalendarInView] = useState(false);
  const [viewport, setViewport] = useState<{ height: number; top: number } | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const nextId = useRef(1);
  /** Set when the chat stepped aside for the sign-up pop-up: focus returns to the launcher when the pop-up closes. */
  const awaitingDialog = useRef(false);
  /** Where focus goes once the panel has opened or closed (an effect, not requestAnimationFrame: that pauses in background tabs). */
  const focusNext = useRef<"panel" | "launcher" | null>(null);
  const pathname = usePathname();

  // Keep out of the way of the embedded booking calendar on /book/.
  useEffect(() => {
    // The calendar section, not the iframe: the frame itself only mounts after hydration.
    const frame = document.getElementById("sessions");
    if (!frame) return;
    const io = new IntersectionObserver(([e]) => setCalendarInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(frame);
    return () => {
      io.disconnect();
      setCalendarInView(false);
    };
  }, [pathname]);

  // Step aside when an action leaves the chat: always for the sign-up pop-up and the booking page, on phones also for a page link
  // (the chat covers the page there). A window capture listener, because BookingDialog stops the click from reaching
  // React. When the pop-up closes, focus goes back to the launcher – the conversation is still there.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLElement>("#concierge [data-aside]");
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.dataset.aside === "dialog") awaitingDialog.current = true;
      else if (a.dataset.aside === "page" && !matchMedia("(max-width: 639px)").matches) return;
      // After the click has reached the link: closing now would unmount it before Next's Link handles the tap, and the
      // browser would do a full page load instead – losing the conversation.
      setTimeout(() => setOpen(false));
    };
    // `close` doesn't bubble, so listen in the capture phase.
    const onClose = (e: Event) => {
      if (!awaitingDialog.current || !(e.target instanceof HTMLDialogElement)) return;
      awaitingDialog.current = false;
      launcher.current?.focus();
    };
    window.addEventListener("click", onClick, true);
    document.addEventListener("close", onClose, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      document.removeEventListener("close", onClose, true);
    };
  }, []);

  // Phones: follow the visual viewport, so the input stays above the on-screen keyboard.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!open || !vv) return;
    const mobile = window.matchMedia("(max-width: 639px)");
    const update = () => setViewport(mobile.matches ? { height: vv.height, top: vv.offsetTop } : null);
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, [open]);

  // New messages: bring the newest question to the top of the log, so a longer answer reads from its start.
  useEffect(() => {
    const el = log.current;
    if (!open || !el) return;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    const lastQuestion = [...el.querySelectorAll<HTMLElement>("[data-question]")].pop();
    el.scrollTo({ top: lastQuestion ? lastQuestion.offsetTop - 16 : el.scrollHeight, behavior });
  }, [msgs, busy, open]);

  useEffect(() => {
    const next = focusNext.current;
    focusNext.current = null;
    // Phones: don't pop the keyboard up on open; focus the panel instead.
    if (next === "panel") (matchMedia("(min-width: 640px)").matches ? input.current : panel.current)?.focus();
    if (next === "launcher") launcher.current?.focus();
  }, [open]);

  const show = () => {
    focusNext.current = "panel";
    setOpen(true);
  };
  const hide = () => {
    focusNext.current = "launcher";
    setOpen(false);
  };

  const push = (...m: NewMsg[]) => setMsgs((prev) => [...prev, ...m.map((x) => ({ ...x, id: nextId.current++ }))]);
  // Context for follow-ups: the previous answer – unless it answered two topics, when "how much is it?" is ambiguous.
  const sinceQuestion = msgs.slice(msgs.findLastIndex((m) => m.role === "user") + 1);
  const lastReply = sinceQuestion.length === 1 && sinceQuestion[0].role === "bot" ? sinceQuestion[0].reply : undefined;
  const lastQuestion = [...msgs].reverse().find((m) => m.role === "user")?.text;

  const ask = async (question: string) => {
    const q = question.trim().slice(0, 500);
    if (!q || busy) return;
    setDraft("");
    const rs = replies(q, new Date(), lastReply);
    push({ role: "user", text: q });
    // Only when no approved answer matched, and only if a backend is configured: personal matters never go there.
    if (rs.length === 1 && !rs[0].confident && api) {
      setBusy(true);
      const ai = await askAi(q, locale);
      setBusy(false);
      push({ role: "bot", reply: rs[0], ai: ai ?? undefined });
    } else push(...rs.map((reply) => ({ role: "bot" as const, reply })));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  const action = (id: ActionId | "faq"): ReactNode => {
    const cls = buttonClass(id === "book" || id === "lobby" ? "dark" : "outline", "px-4 py-2.5 text-[0.6875rem] text-ink");
    const label = t.actions[id];
    if (id === "book" || id === "membership" || id === "baf" || id === "gift" || id === "faq") {
      const href =
        id === "book"
          ? pages.bookSessions(locale)
          : id === "membership"
            ? pages.signup(locale)
            : id === "baf"
              ? pages.bringAFriend(locale)
              : id === "gift"
                ? pages.giftCard(locale)
                : pages.faq(locale);
      return (
        <Link key={id} prefetch={false} href={href} data-aside={asideFor(id)} className={cls}>
          {label}
        </Link>
      );
    }
    if (id === "lobby" || id === "havnegade")
      return (
        <a key={id} href={id === "lobby" ? links.signupRefshaleoen : links.signupHavnegade} data-aside={asideFor(id)} className={cls}>
          {label}
        </a>
      );
    if (id === "contact") {
      const body = lastQuestion ? `\n\n—\n${lastQuestion}` : "";
      return (
        <a key={id} href={`mailto:${site.email}?subject=${encodeURIComponent(t.contactSubject)}&body=${encodeURIComponent(body)}`} className={cls} title={t.contactNote}>
          {label}
          <span className="sr-only"> – {t.contactNote}</span>
        </a>
      );
    }
    return (
      <a key={id} href={id === "login" ? links.memberLogin : links.directions} target="_blank" rel="noopener noreferrer" className={cls}>
        {label}
        <span className="sr-only"> {newTab}</span>
      </a>
    );
  };

  /** A short approved answer, with the full FAQ answer (or, for a first-time visitor answer, its page) one tap away. */
  const answer = (key: string) => {
    const text = summaryOf(key);
    if (!text) return null;
    const more = moreOf(key);
    if (key.startsWith("site:"))
      return (
        <>
          <p className="mt-2 first:mt-0">{text}</p>
          {more && (
            <p className="mt-1 text-[0.8125rem] text-stone">
              <Link prefetch={false} href={`${pages[more.page](locale)}${more.hash ? `#${more.hash}` : ""}`} data-aside="page" className="link-underline inline-block py-1 text-ink">
                {t.readMore}
                <span className="sr-only">: {questionOf(key)}</span>
              </Link>
            </p>
          )}
        </>
      );
    const id = faqIdOf(key);
    return (
      <>
        <p className="mt-2 first:mt-0">{text}</p>
        <p className="mt-1 text-[0.8125rem] text-stone">
          <Link prefetch={false} href={`${pages.faq(locale)}#${id}`} data-aside="page" className="link-underline inline-block py-1 text-ink">
            {t.fullAnswer}
            <span className="sr-only">: {questionOf(id)}</span>
          </Link>
          {t.faqLanguage && <span> · {t.faqLanguage}</span>}
        </p>
      </>
    );
  };

  const suggestions = (r: Reply) =>
    r.suggest.length > 0 && (
      <div className="mt-4 border-t border-ink/10 pt-3">
        {r.kind !== "clarify" && r.kind !== "fallback" && <p className="eyebrow text-wood">{t.related}</p>}
        <ul className="mt-1.5 flex flex-col items-start gap-1">
          {r.suggest.map((key) => (
            <li key={key}>
              <button type="button" onClick={() => push({ role: "user", text: questionOf(key) }, { role: "bot", reply: forFaq(key) })} className="link-underline py-1 text-left text-sm text-ink">
                {questionOf(key)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    );

  const botMessage = (m: Extract<Msg, { role: "bot" }>) => {
    const r = m.reply;
    const dayName = r.day !== undefined ? days[r.day] : "";
    if (m.ai)
      return (
        <>
          <p className="eyebrow inline-block rounded-full bg-harbour px-2.5 py-1 text-paper">{t.ai}</p>
          <p className="mt-3 whitespace-pre-line">{m.ai.answer}</p>
          <p className="mt-2 text-xs text-stone">{t.aiNote}</p>
          <ul className="mt-3 space-y-1 text-sm">
            {m.ai.sources.map((id) => (
              <li key={id}>
                <Link prefetch={false} href={`${pages.faq(locale)}#${id}`} data-aside="page" className="link-underline text-ink">
                  {t.source}: {questionOf(id)}
                </Link>
              </li>
            ))}
          </ul>
          {m.ai.actions.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{m.ai.actions.map(action)}</div>}
        </>
      );
    const intro =
      r.kind === "greeting"
        ? t.greeting
        : r.kind === "thanks"
          ? t.thanks
          : r.kind === "clarify"
            ? t.clarify
            : r.kind === "fallback"
              ? t.fallback
              : r.kind === "login"
                ? t.login
                : r.kind === "availability"
                  ? t.availability.replace("{day}", dayName ? t.availabilityDay.replace("{day}", dayName) : "")
                  : r.kind === "escalate"
                    ? t.escalate[r.topic as keyof Text["escalate"]]
                    : r.topic === "member" || r.topic === "visit" || r.topic === "membership"
                      ? t.menu[r.topic]
                      : r.kind === "hours"
                        ? dayName
                          ? t.hours.day.replace("{day}", dayName)
                          : t.hours.week
                        : null;
    return (
      <>
        {intro && <p>{intro}</p>}
        {r.kind === "hours" && (
          <>
            <OpeningHours initial={hours} days={days} closed={closed} highlight={r.day} className="mt-3 max-w-xs text-ink" rowClassName="border-ink/15" />
            <p className="mt-2 text-xs text-stone">{t.hours.note}</p>
          </>
        )}
        {r.answer && <div className={intro ? "mt-3" : ""}>{answer(r.answer)}</div>}
        {r.actions.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{r.actions.map(action)}</div>}
        {suggestions(r)}
      </>
    );
  };

  return (
    <>
      <button
        ref={launcher}
        type="button"
        onClick={show}
        aria-expanded={open}
        aria-controls="concierge"
        aria-label={t.launcher}
        className={`fixed right-4 z-30 flex items-center gap-2 rounded-full bg-ink py-3 pr-3 pl-3 text-paper shadow-lg transition-[opacity,translate,background-color] duration-500 ease-calm hover:bg-harbour focus-visible:outline-offset-4 focus-visible:outline-ink sm:pr-5 sm:pl-4 ${
          open || calendarInView ? "pointer-events-none translate-y-2 opacity-0" : ""
        }`}
        style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
        tabIndex={open || calendarInView ? -1 : undefined}
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M3.5 4.5h13v8.5h-7l-3.5 3v-3H3.5z" strokeLinejoin="round" />
        </svg>
        <span className="text-[0.6875rem] font-medium tracking-[0.16em] uppercase max-sm:sr-only">{t.launcher}</span>
      </button>

      {open && (
        <div
          ref={panel}
          id="concierge"
          role="dialog"
          aria-modal="false"
          aria-labelledby="concierge-title"
          tabIndex={-1}
          onKeyDown={(e) => e.key === "Escape" && hide()}
          className="fixed inset-x-0 top-0 z-40 flex h-dvh flex-col overflow-clip bg-paper text-ink shadow-2xl outline-none transition-[opacity,translate] duration-300 ease-calm starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none sm:inset-x-auto sm:top-auto sm:right-4 sm:bottom-4 sm:h-[min(44rem,calc(100dvh-7rem))] sm:w-[26rem] lg:w-[28rem]"
          style={viewport ? { height: viewport.height, top: viewport.top } : undefined}
        >
          <header className="flex items-start justify-between gap-4 bg-ink px-5 pb-4 text-paper" style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}>
            <div>
              <h2 id="concierge-title" className="font-serif text-2xl leading-tight">
                {t.title}
              </h2>
              <p className="mt-1 text-xs text-fog">{t.subtitle}</p>
            </div>
            <div className="flex items-center gap-1">
              {msgs.length > 0 && (
                <button type="button" onClick={() => setMsgs([])} className="px-2 py-2.5 text-[0.6875rem] tracking-[0.12em] text-paper/80 uppercase hover:text-paper">
                  {t.restart}
                </button>
              )}
              <button type="button" onClick={hide} aria-label={t.close} className="-mr-2 p-2.5 hover:text-golden-hour">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" stroke="currentColor" strokeWidth="1.3">
                  <path d="M2 2l12 12M14 2L2 14" />
                </svg>
              </button>
            </div>
          </header>

          <div ref={log} role="log" aria-live="polite" className="relative flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5 text-[0.9375rem] leading-relaxed">
            <div>
              <p className="font-serif text-xl leading-snug">{t.welcome}</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {quick.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => push({ role: "user", text: t.quick[id] }, { role: "bot", reply: menu(id) })}
                    className="border border-ink/20 px-3 py-3 text-left text-sm transition-colors duration-300 hover:border-ink hover:bg-sand"
                  >
                    {t.quick[id]}
                  </button>
                ))}
              </div>
            </div>
            {msgs.map((m) =>
              m.role === "user" ? (
                <div key={m.id} data-question className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-sand px-4 py-2.5">
                    <span className="sr-only">{t.you}: </span>
                    {m.text}
                  </p>
                </div>
              ) : (
                <div key={m.id} className="max-w-[95%] border-l border-warm-stone/50 pl-4 transition-opacity duration-500 ease-calm starting:opacity-0 motion-reduce:transition-none">
                  <span className="sr-only">{t.bot}: </span>
                  {botMessage(m)}
                </div>
              ),
            )}
            {busy && (
              <p className="flex items-center gap-1 text-sm text-stone">
                {t.thinking}
                <span aria-hidden="true" className="motion-safe:animate-pulse">
                  …
                </span>
              </p>
            )}
          </div>

          <form onSubmit={submit} className="border-t border-ink/10 bg-paper px-4 pt-3" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
            <div className="flex items-center gap-2">
              <label htmlFor="concierge-input" className="sr-only">
                {t.label}
              </label>
              <input
                ref={input}
                id="concierge-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={500}
                autoComplete="off"
                enterKeyHint="send"
                placeholder={t.placeholder}
                className="min-w-0 flex-1 border border-ink/20 bg-paper px-3 py-3 text-base placeholder:text-stone focus:border-ink focus-visible:outline-none sm:text-sm"
              />
              <button type="submit" disabled={!draft.trim() || busy} className={buttonClass("dark", "px-4 py-3 disabled:opacity-40")}>
                {t.send}
              </button>
            </div>
            <p className="mt-2 text-xs leading-snug text-stone">{t.footnote}</p>
          </form>
        </div>
      )}
    </>
  );
}
