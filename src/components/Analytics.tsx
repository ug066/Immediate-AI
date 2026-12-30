"use client";

import { useEffect } from "react";

const GTM_ID = "GTM-T68JMLDD";

/**
 * Loads Google Tag Manager after the first user interaction, with a timed
 * fallback, so the 180 KB tag script does not compete with the page's text,
 * images and fonts while the first screen is painting.
 */
export default function Analytics() {
  useEffect(() => {
    let loaded = false;
    let timer: number | undefined;

    const load = () => {
      if (loaded) return;
      loaded = true;
      events.forEach((name) =>
        window.removeEventListener(name, load)
      );
      if (timer) window.clearTimeout(timer);

      const w = window as unknown as { dataLayer?: unknown[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(script);
    };

    const events = ["pointerdown", "keydown", "touchstart", "scroll", "wheel"];
    events.forEach((name) =>
      window.addEventListener(name, load, { passive: true, once: true })
    );
    timer = window.setTimeout(load, 5000);

    return () => {
      events.forEach((name) => window.removeEventListener(name, load));
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return null;
}
