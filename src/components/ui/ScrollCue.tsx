"use client";

import { useEffect, useState, type CSSProperties } from "react";

/**
 * "Scroll to explore" at the foot of the homepage hero: a link to the next section (smooth unless reduced motion is
 * asked for, see html in globals.css) that fades out once the visitor starts scrolling. On phones only the arrow shows;
 * the words stay for screen readers. It sits in the hero's flow, under the copy, so it can never cover the buttons. On
 * screens lower than the hero's 34rem minimum (phones held sideways) it would start below the fold, so it is left out.
 */
export function ScrollCue({ href, label }: { href: string; label: string }) {
  const [away, setAway] = useState(false);

  useEffect(() => {
    const onScroll = () => setAway(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // The entrance animation sits on the wrapper, so it doesn't fight the link's own fade.
    <span className="hero-reveal mb-4 md:mb-7 [@media(max-height:34rem)]:hidden" style={{ "--d": "1.1s" } as CSSProperties}>
      <a
        href={href}
        aria-hidden={away || undefined}
        tabIndex={away ? -1 : undefined}
        className={`flex flex-col items-center gap-2.5 px-4 py-2 text-paper/80 transition-[opacity,color] duration-700 ease-calm hover:text-paper ${away ? "pointer-events-none opacity-0" : ""}`}
      >
        <span className="text-[0.625rem] font-medium tracking-[0.28em] uppercase [text-shadow:0_1px_12px_rgb(0_0_0/0.55)] max-sm:sr-only">{label}</span>
        <svg aria-hidden="true" viewBox="0 0 12 40" fill="none" stroke="currentColor" strokeWidth="1" className="scroll-cue h-7 w-3 drop-shadow-[0_1px_6px_rgb(0_0_0/0.5)] md:h-10">
          <path d="M6 0v38M1.5 33.5 6 38l4.5-4.5" />
        </svg>
      </a>
    </span>
  );
}
