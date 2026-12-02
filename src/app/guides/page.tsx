import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { GUIDES } from "@/content/guides";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/guides",
  title: "Trading Guides For Beginners",
  description:
    "Free trading guides on backtesting, paper trading, risk management and position sizing. Learn to trade with a plan before you risk real money.",
});

export default function GuidesIndexPage() {
  return (
    <>
      <PageHero
        label="Guides"
        title="Trading Guides For Beginners"
        sub="Plain language guides on testing strategies, practising safely and managing risk. Education first, real money later."
      />
      <section>
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-24 md:grid-cols-3 lg:px-10">
          {GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group flex flex-col rounded-2xl border border-white/8 bg-coal p-8 transition-colors hover:border-volt/40"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-mist">
                {g.readingMinutes} min read
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold leading-snug">
                {g.title}
              </h2>
              <p className="mt-4 leading-relaxed text-mist">{g.description}</p>
              <span className="mt-auto pt-6 text-sm font-semibold text-volt">
                Read the guide <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
