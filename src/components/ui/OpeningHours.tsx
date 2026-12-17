"use client";

import { useEffect, useState } from "react";
import { fetchOpenHours, type DayHours } from "@/lib/open-hours";

/**
 * Opening hours as a list of days. `initial` is what the API said at build time (or site.hours if it was down then);
 * the browser asks the API again on load, so a change in Glaecier's admin shows without a new deploy.
 */
export function OpeningHours({
  initial,
  days,
  closed,
  className = "",
  rowClassName = "border-paper/15",
  highlight,
}: {
  initial: DayHours[];
  days: readonly string[];
  closed: string;
  className?: string;
  /** Divider colour: light on the dark footer by default. */
  rowClassName?: string;
  /** Monday-first index of a day to emphasise (the concierge, asked about one day). */
  highlight?: number;
}) {
  const [hours, setHours] = useState(initial);

  useEffect(() => {
    const controller = new AbortController();
    fetchOpenHours({ signal: controller.signal }).then((fresh) => fresh && setHours(fresh));
    return () => controller.abort();
  }, []);

  return (
    <dl className={className}>
      {hours.map((h, i) => (
        <div key={days[i]} className={`flex justify-between border-b py-1.5 ${rowClassName} ${i === highlight ? "font-bold" : ""}`}>
          <dt>{days[i]}</dt>
          <dd className="tabular-nums">{h.closed ? closed : `${h.open}–${h.close}`}</dd>
        </div>
      ))}
    </dl>
  );
}
