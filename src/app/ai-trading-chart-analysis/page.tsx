import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LongForm from "@/components/LongForm";
import { CHART_DEEP_DIVE } from "@/content/deepDives";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import Candles from "@/components/Candles";
import FaqList from "@/components/FaqList";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = pageMeta({
  path: "/ai-trading-chart-analysis",
  title: "AI Trading Chart Analysis In Plain English",
  description:
    "AI trading chart analysis that spots patterns, marks support and resistance and explains indicators in plain English. Learn to read charts faster.",
});

const STEPS = [
  {
    num: "01",
    title: "Scan",
    text: "The AI trading analyzer scans price action across the timeframes you follow.",
  },
  {
    num: "02",
    title: "Mark",
    text: "Support, resistance and patterns get marked right on the chart.",
  },
  {
    num: "03",
    title: "Explain",
    text: "Every finding comes with a plain language note. No jargon walls.",
  },
  {
    num: "04",
    title: "You Decide",
    text: "You review the chart, check your plan and make the call.",
  },
];

const POINTS = [
  {
    title: "Pattern Recognition",
    text: "Triangles, ranges, breakouts and reversals get flagged automatically so you stop missing setups hidden in noise.",
    icon: "target",
  },
  {
    title: "Key Levels Marked",
    text: "Support and resistance areas are drawn for you. You always know where the market has turned before.",
    icon: "layers",
  },
  {
    title: "Indicators Translated",
    text: "Momentum, volume and trend readings arrive as simple sentences, not colored lines you have to decode.",
    icon: "chat",
  },
  {
    title: "Multiple Timeframes",
    text: "See what the long term says and what the short term is doing. Both views sit beside each other.",
    icon: "clock",
  },
];

function PointIcon({ name }: { name: string }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#a8760a",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (name === "target") {
    return (
      <svg {...common} aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    );
  }
  if (name === "layers") {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M12 3 2 9l10 6 10-6-10-6Z" />
        <path d="m2 15 10 6 10-6" />
      </svg>
    );
  }
  if (name === "chat") {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L4 20l1.1-4.3A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8.5 10.5h7M8.5 13.5h4" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

const FAQS = [
  {
    q: "Do I Need Chart Reading Experience?",
    a: "No. AI trading chart analysis is built for beginners. Patterns, levels and indicators are explained in plain English as they are found.",
  },
  {
    q: "Can AI Chart Analysis Predict Prices?",
    a: "No. No tool can predict prices. Chart analysis highlights patterns, levels and conditions so you can make informed decisions. Markets can always surprise you.",
  },
  {
    q: "Which Timeframes Does The Analyzer Cover?",
    a: "You can review charts across multiple timeframes, from short intraday views to longer term pictures. Both views work together.",
  },
  {
    q: "Does It Replace My Own Analysis?",
    a: "It should not. Think of the AI trading analyzer as a research partner. It does the scanning so you can spend your time on decisions.",
  },
];

export default function AITradingChartAnalysisPage() {
  return (
    <>
      <PageHero
        label="AI Trading Chart Analysis"
        title={
          <>
            AI Trading Chart Analysis That{" "}
            <span className="font-serif text-volt">
              Reads Charts For You
            </span>
          </>
        }
        sub="Patterns, levels and indicators explained in plain English. You spend less time squinting and more time deciding."
      />

      <section className="border-t border-white/5">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <Reveal>
              <p className="label">The Basics</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                What Is AI Trading Chart Analysis?
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 text-lg leading-relaxed text-mist">
                Chart analysis means reading price patterns, trends, levels and
                indicators to understand what a market has been doing. Most
                traders take years to learn it. AI trading chart analysis does
                the scanning for you and explains what it finds in plain
                language.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                You still make every decision. The analyzer just makes sure you
                never look at a chart without knowing where the key levels and
                patterns actually are.
              </p>
            </Reveal>
          </div>
          <div>
            <Reveal delay={120}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/immediateai-img06.avif"
                alt="AI trading chart analysis in action"
                loading="lazy"
                decoding="async"
                className="h-full min-h-[280px] w-full rounded-2xl border border-black/10 object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label">How It Works</p>
              <h2 className="mt-6 font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                From Raw Chart To Clear Read In Four Steps
              </h2>
            </Reveal>
            <div className="mt-12">
              {STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <div className="flex gap-6 border-t border-white/8 py-7">
                    <span className="font-serif text-2xl text-volt">
                      {s.num}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium">
                        {s.title}
                      </h3>
                      <p className="mt-2 leading-relaxed text-mist">{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <div className="border-t border-white/8" />
            </div>
          </div>
          <div className="flex items-center lg:col-span-7">
            <Reveal delay={150} className="w-full">
              <Candles />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <p className="label">Key Benefits</p>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              What An AI Trading Analyzer Does For You
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
            {POINTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="border-t border-white/8 pt-8">
                  <PointIcon name={p.icon} />
                  <h3 className="mt-5 font-display text-xl font-medium">{p.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-mist">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <LongForm {...CHART_DEEP_DIVE} />

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <p className="label">Common Questions</p>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              AI Trading Chart Analysis FAQs
            </h2>
          </Reveal>
          <div className="mt-12">
            <FaqList items={FAQS} />
          </div>
          <Reveal delay={150}>
            <p className="mt-10 text-sm leading-relaxed text-mist">
              Chart analysis is a research tool, not financial advice. No
              pattern, level or indicator guarantees a market move. See our
              full{" "}
              <Link href="/risk-disclaimer" className="text-volt hover:underline">
                Risk Disclaimer
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="See Your Charts In Plain English"
        sub="Open a free account and let the AI trading analyzer do the scanning. Your paper trading account starts the same minute."
        primary={{ label: "Get Started Free", href: "/#get-started" }}
        secondary={{
          label: "Explore The Platform",
          href: "/ai-trading-platform",
        }}
      />
    </>
  );
}
