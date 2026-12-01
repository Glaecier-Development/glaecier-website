"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A row of cards that scrolls sideways: by swiping, trackpad or shift+wheel natively, and by two arrow buttons on the
 * photos (vertically centred at the left and right edge) for a mouse. Touch screens get no arrows: there you swipe.
 * Each arrow moves one card and disappears at its end of the row.
 */
export function CardRail({ label, previous, next, children }: { label: string; previous: string; next: string; children: ReactNode }) {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  // Light discs so they read on any photo; only for a mouse or trackpad (pointer-fine), never on a touch screen.
  const arrow =
    "absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-paper/85 text-ink shadow-sm backdrop-blur-sm transition-[background-color,opacity] duration-300 hover:bg-paper pointer-fine:grid disabled:pointer-events-none disabled:opacity-0";
  return (
    <div className="relative">
      <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-label={previous} className={`${arrow} left-5 sm:left-6`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button type="button" onClick={() => move(1)} disabled={edges.end} aria-label={next} className={`${arrow} right-5 sm:right-6`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <ul
        ref={rail}
        aria-label={label}
        // relative: keeps absolutely positioned children (sr-only text) inside the scroller, or they widen the whole page.
        className="relative flex snap-x snap-mandatory scroll-px-2 gap-2 overflow-x-auto px-2 pb-2 [scrollbar-width:none] sm:scroll-px-3 sm:gap-3 sm:px-3 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
    </div>
  );
}
