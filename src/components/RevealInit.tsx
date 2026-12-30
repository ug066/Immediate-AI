"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One client component for the whole site that powers the `.reveal` scroll
 * animation with a single shared IntersectionObserver. Elements already on
 * screen stay visible immediately. Elements below the fold are hidden until
 * they scroll into view.
 */
export default function RevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    let io: IntersectionObserver | null = null;

    const setup = () => {
      const nodes = document.querySelectorAll<HTMLElement>(
        ".reveal:not([data-reveal-ready])"
      );
      if (nodes.length === 0) return;
      if (!io) {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const el = entry.target as HTMLElement;
                el.classList.remove("reveal-pending");
                el.classList.add("is-in");
                io?.unobserve(el);
              }
            });
          },
          { threshold: 0.12 }
        );
      }
      nodes.forEach((el) => el.setAttribute("data-reveal-ready", "1"));
      // Read all positions first, then apply classes, so the browser does not
      // recalculate layout between every element.
      const viewportHeight = window.innerHeight;
      const positions = Array.from(nodes).map(
        (el) => el.getBoundingClientRect().top
      );
      const hidden: HTMLElement[] = [];
      nodes.forEach((el, i) => {
        if (positions[i] < viewportHeight) return;
        hidden.push(el);
      });
      hidden.forEach((el) => el.classList.add("reveal-pending"));
      hidden.forEach((el) => io?.observe(el));
    };

    setup();
    // After a client-side navigation the new page is in the DOM by the time
    // this effect runs; the short timeout catches anything painted late.
    const timer = window.setTimeout(setup, 150);

    return () => {
      window.clearTimeout(timer);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
