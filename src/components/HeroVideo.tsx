"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const setRate = () => {
      v.playbackRate = 0.6;
    };
    v.addEventListener("loadedmetadata", setRate);
    v.addEventListener("ratechange", setRate);

    // Load the video only after the page has finished loading, so it does
    // not compete with text, fonts and images for bandwidth (better LCP).
    // Visitors who prefer reduced motion keep the static poster.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const start = () => {
      if (reduceMotion) return;
      v.preload = "auto";
      v.load();
      v.play().catch(() => {});
    };
    let timer: number | undefined;
    const schedule = () => {
      timer = window.setTimeout(start, 300);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
      v.removeEventListener("loadedmetadata", setRate);
      v.removeEventListener("ratechange", setRate);
    };
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/hero.mp4"
        poster="/images/hero-poster.webp"
        muted
        loop
        playsInline
        preload="none"
      />
      {/* black layer over the video */}
      <div className="absolute inset-0 bg-black/45" />
      {/* extra depth for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/5 to-black/55" />
    </div>
  );
}
