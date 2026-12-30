"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/ai-trading-platform", label: "AI Trading Platform" },
  { href: "/automated-trading-system", label: "Trading System" },
  { href: "/automated-trading-software", label: "Trading Software" },
  { href: "/ai-trading-assistant", label: "AI Assistant" },
  { href: "/ai-trading-chart-analysis", label: "Chart Analysis" },
  { href: "/guides", label: "Guides" },
  { href: "/contact", label: "Contact" },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const firstLink = panel?.querySelector<HTMLElement>("a");
    firstLink?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && panel) {
        const links = Array.from(
          panel.querySelectorAll<HTMLElement>("a[href]")
        );
        if (links.length === 0) return;
        const first = links[0];
        const last = links[links.length - 1];
        const active = document.activeElement;
        const inside = active instanceof Node && panel.contains(active);
        if (e.shiftKey) {
          if (!inside || active === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (!inside || active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          pathname === "/" && !scrolled && !open
            ? "border-transparent bg-transparent"
            : "border-[#ffffff]/10 bg-[#0d0f14]/95 shadow-lg shadow-black/30 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5"
            aria-label="Immediate AI home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.webp"
              alt="Immediate AI"
              width={350}
              height={55}
              className="h-9 w-auto md:h-10"
            />
          </Link>

          <nav className="hidden items-center gap-5 whitespace-nowrap xl:flex 2xl:gap-6">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm transition-colors ${
                  pathname === l.href
                    ? "text-[#ffffff]"
                    : "text-[#b9b7ae] hover:text-[#ffffff]"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <button
            ref={menuButtonRef}
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 xl:hidden"
          >
            <span
              className={`h-[2px] w-6 bg-[#e8e6df] transition-transform duration-300 ${
                open ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[2px] w-6 bg-[#e8e6df] transition-transform duration-300 ${
                open ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-[#0d0f14] px-8 pb-8 pt-[76px] xl:hidden"
        >
          <div className="my-auto">
            <nav className="flex flex-col">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-[#ffffff]/10 py-4 font-display text-xl font-medium text-[#e8e6df] sm:py-5 sm:text-2xl md:text-3xl"
                >
                  {l.label}
                  <span className="text-xl text-[#ffb806] sm:text-2xl" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </nav>
            <p className="mt-10 text-center text-sm text-[#8a8880]">
              AI trading platform for global traders
            </p>
          </div>
        </div>
      )}
    </>
  );
}
