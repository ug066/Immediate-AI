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

    // Load the video only after the visitor interacts, or after the page has
    // been open for a few quiet seconds. The 1.7 MB video then never competes
    // with text, fonts and images while the first screen is painting.
    // Visitors who prefer reduced motion keep the static poster.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      return () => {
        v.removeEventListener("loadedmetadata", setRate);
        v.removeEventListener("ratechange", setRate);
      };
    }

    let started = false;
    let timer: number | undefined;
    const events = ["pointerdown", "keydown", "touchstart", "scroll", "wheel"];
    const start = () => {
      if (started) return;
      started = true;
      cleanup();
      v.preload = "auto";
      v.load();
      v.play().catch(() => {});
    };
    let loadListenerAttached = false;
    const scheduleFallback = () => {
      if (loadListenerAttached) {
        window.removeEventListener("load", scheduleFallback);
        loadListenerAttached = false;
      }
      timer = window.setTimeout(start, 5000);
    };
    const cleanup = () => {
      events.forEach((name) => window.removeEventListener(name, start));
      if (timer) window.clearTimeout(timer);
      if (loadListenerAttached) {
        window.removeEventListener("load", scheduleFallback);
        loadListenerAttached = false;
      }
    };
    events.forEach((name) =>
      window.addEventListener(name, start, { passive: true, once: true })
    );
    if (document.readyState === "complete") scheduleFallback();
    else {
      loadListenerAttached = true;
      window.addEventListener("load", scheduleFallback, { once: true });
    }

    return () => {
      cleanup();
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
