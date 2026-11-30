import Link from "next/link";

const COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "AI Trading Platform", href: "/ai-trading-platform" },
      { label: "Automated Trading System", href: "/automated-trading-system" },
      { label: "Automated Trading Software", href: "/automated-trading-software" },
      { label: "AI Trading Assistant", href: "/ai-trading-assistant" },
      { label: "AI Trading Chart Analysis", href: "/ai-trading-chart-analysis" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Get Started", href: "/#get-started" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms And Conditions", href: "/terms-and-conditions" },
      { label: "Risk Disclaimer", href: "/risk-disclaimer" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.webp"
              alt="Immediate AI"
              className="h-10 w-auto"
            />
            <p className="mt-6 max-w-sm leading-relaxed text-mist">
              An AI trading platform that reads markets, explains charts and
              tests your ideas. Built for traders who want a plan, not a guess.
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist/70">
              Immediate AI is an analysis and research platform. Nothing on
              this site is financial advice. Trading carries risk. Always do
              your own research.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-mist">
                {col.title}
              </p>
              <ul className="mt-6 space-y-4">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-paper/80 transition-colors hover:text-volt"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-white/5 py-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-mist/70">
            © 2026 Immediate AI. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 text-sm text-mist/70">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-volt"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-volt"
            >
              Terms And Conditions
            </Link>
            <Link
              href="/risk-disclaimer"
              className="transition-colors hover:text-volt"
            >
              Risk Disclaimer
            </Link>
          </div>
        </div>

        <div className="overflow-hidden border-t border-white/5 pb-10 pt-14">
          <p
            className="select-none bg-gradient-to-b from-white/12 to-white/0 bg-clip-text text-center font-display text-[clamp(3rem,13vw,11rem)] font-semibold leading-none tracking-tight text-transparent"
            aria-hidden="true"
          >
            Immediate AI
          </p>
        </div>
      </div>
    </footer>
  );
}
