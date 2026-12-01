"use client";

import { useEffect, useRef, useState } from "react";

type Film = { src: string; poster: string };

/**
 * A muted, looping film shown whole (contained, never cropped) in its parent, over its poster; give the parent a dark
 * background for any space around it. The poster is the first paint and the fallback for
 * reduced motion, data saver and blocked autoplay; the film is only downloaded when allowed, fades in once frames
 * play, and pauses off screen. `large` is a sharper version for screens from 1024 px, so phones never fetch it.
 * Decorative: the page's text carries the meaning. (HeroFilm does the same for the homepage's two films.)
 */
export function FilmPanel({ film, large, className = "" }: { film: Film; large?: Film; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!video || saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.src = video.dataset.large && window.matchMedia("(min-width: 1024px)").matches ? video.dataset.large : video.dataset.src!;
    video.muted = true; // React doesn't always render the muted attribute; iOS needs it for inline autoplay.
    const onPlaying = () => setPlaying(true);
    video.addEventListener("playing", onPlaying);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting)
        video.play().catch(() => {}); // blocked autoplay simply leaves the poster
      else video.pause();
    });
    io.observe(video);
    return () => {
      io.disconnect();
      video.removeEventListener("playing", onPlaying);
    };
  }, []);

  return (
    <div className={className}>
      <picture>
        {large && <source media="(min-width: 1024px)" srcSet={large.poster} />}
        <img src={film.poster} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-contain" />
      </picture>
      {/* data-* carry the sources so the static export check can see them; src is set client-side when allowed. */}
      <video
        ref={ref}
        data-src={film.src}
        data-large={large?.src}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="none"
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-1000 ease-calm ${playing ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
