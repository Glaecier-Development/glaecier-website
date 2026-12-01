import type { ReactNode } from "react";

/**
 * A short list of questions as native <details> answers, styled like the FAQ page (same dividers, plus/minus, open
 * background and the .faq-item slide in globals.css). Keyboard and screen readers get the browser's own behaviour.
 */
export function Accordion({ items, headingLevel = "h3" }: { items: { id: string; q: string; a: ReactNode }[]; headingLevel?: "h3" | "h4" }) {
  const Heading = headingLevel;
  return (
    <div className="border-t border-ink/15">
      {items.map((item) => (
        <details key={item.id} id={item.id} className="faq-item group -mx-5 scroll-mt-14 border-b border-ink/15 px-5 transition-colors duration-500 open:bg-sand/45 md:-mx-8 md:px-8 lg:scroll-mt-8">
          {/* summary allows phrasing content plus one heading, so the parts are placed with a grid, not wrapper divs. */}
          <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] gap-x-6 py-6 focus-visible:outline-offset-4 md:py-7 [&::-webkit-details-marker]:hidden">
            <Heading className="col-start-1 font-serif text-[1.625rem] leading-snug transition-colors group-hover:text-wood md:text-[1.875rem]">{item.q}</Heading>
            {/* Plus; the upright bar turns flat when open, leaving a minus. */}
            <span aria-hidden="true" className="relative col-start-2 row-start-1 mt-3 block size-4 self-start text-ink">
              <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
              <span className="absolute top-0 left-1/2 h-4 w-px bg-current transition-transform duration-500 ease-calm group-open:rotate-90 motion-reduce:transition-none" />
            </span>
          </summary>
          <div className="max-w-2xl space-y-4 pb-10 text-[0.9375rem] leading-[1.8] text-stone md:text-base">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
