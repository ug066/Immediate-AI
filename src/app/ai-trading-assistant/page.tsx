import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LongForm from "@/components/LongForm";
import { ASSISTANT_DEEP_DIVE } from "@/content/deepDives";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import SignalFeed from "@/components/SignalFeed";
import FaqList from "@/components/FaqList";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = pageMeta({
  path: "/ai-trading-assistant",
  title: "AI Trading Assistant That Explains Markets",
  description:
    "An AI trading assistant that reads markets, explains charts and checks risk in plain language, for stocks, crypto, forex and more. You make every decision.",
});

const HELPS = [
  {
    num: "01",
    title: "Reads Markets For You",
    text: "Price action, volume and momentum get scanned and turned into plain language reads. You always know what is moving and why.",
  },
  {
    num: "02",
    title: "Explains Charts As It Finds Things",
    text: "Patterns, levels and indicators are marked and explained. No decoding required.",
  },
  {
    num: "03",
    title: "Checks Risk Before You Click",
    text: "Position size, stops and exposure are calculated for every idea. The downside is never hidden.",
  },
  {
    num: "04",
    title: "Tests Ideas On Paper",
    text: "Your assistant helps you practice with virtual funds so real lessons never cost real money.",
  },
];

const FAQS = [
  {
    q: "Does The AI Trading Assistant Trade For Me?",
    a: "No. The assistant prepares analysis, signals and risk checks. You review everything and approve every trade yourself.",
  },
  {
    q: "How Is An Assistant Different From A Trading Bot?",
    a: "A bot acts for you. An assistant works beside you. It does the research and you keep the control.",
  },
  {
    q: "Can It Work As An AI Stock Trading Assistant?",
    a: "Yes. Whatever markets you follow, the assistant reads the data and charts you select and explains what it finds in plain language.",
  },
  {
    q: "Does The Assistant Give Financial Advice?",
    a: "No. The assistant provides research tools, not financial advice. Every decision and its risk stays with you. Read our Risk Disclaimer for details.",
  },
];

export default function AITradingAssistantPage() {
  return (
    <>
      <PageHero
        label="AI Trading Assistant"
        title={
          <>
            An AI Trading Assistant That{" "}
            <span className="font-serif text-volt">
              Works Beside You
            </span>
          </>
        }
        sub="Think of it as a research partner that never sleeps. It reads, it explains, it checks. You decide."
      />

      <section className="border-t border-white/5">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <Reveal>
              <p className="label">The Basics</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                What Is An AI Trading Assistant?
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 text-lg leading-relaxed text-mist">
                An AI trading assistant is a tool that does the research heavy
                lifting for you. It scans markets, reads charts, flags setups
                and checks risk. Then it hands everything back to you in plain
                language.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                It is not a replacement for your judgment. It is support for
                your judgment. An AI powered trading assistant makes you faster,
                not careless.
              </p>
            </Reveal>
          </div>
          <div>
            <Reveal delay={120}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/immediateai-img05.svg"
                alt="AI trading assistant working beside a trader"
                loading="lazy"
                decoding="async"
                className="h-full min-h-[280px] w-full rounded-2xl border border-black/10 bg-coal object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <p className="label">In Practice</p>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              Four Ways The Assistant Helps You Trade
            </h2>
          </Reveal>
          <div className="mt-14">
            {HELPS.map((h, i) => (
              <Reveal key={h.title} delay={i * 60}>
                <div className="grid gap-4 border-t border-white/8 py-9 md:grid-cols-12 md:items-baseline">
                  <span className="font-serif text-2xl text-volt md:col-span-2">
                    {h.num}
                  </span>
                  <h3 className="font-display text-2xl font-medium md:col-span-4">
                    {h.title}
                  </h3>
                  <p className="leading-relaxed text-mist md:col-span-6">
                    {h.text}
                  </p>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-white/8" />
          </div>
        </div>
      </section>

      <section className="border-t border-white/5">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <Reveal>
              <p className="label">Assistant In Action</p>
              <h2 className="mt-6 font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                Every Update Comes With A Reason
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist">
                No mystery alerts. Each update tells you what happened, why it
                matters and what the risk looks like. Then you decide.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <Link
                href="/automated-trading-system"
                className="mt-10 inline-flex items-center gap-3 font-semibold text-volt transition-colors hover:text-paper"
              >
                See The Full Automated System{" "}
                <span className="arr text-xl" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
          <div>
            <Reveal delay={150}>
              <SignalFeed />
            </Reveal>
          </div>
        </div>
      </section>

      <LongForm {...ASSISTANT_DEEP_DIVE} />

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <p className="label">Common Questions</p>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              AI Trading Assistant FAQs
            </h2>
          </Reveal>
          <div className="mt-12">
            <FaqList items={FAQS} />
          </div>
        </div>
      </section>

      <CTASection
        title="Meet Your Trading Assistant Today"
        sub="Open a free account and put the assistant to work. Paper trading included from the first minute."
        primary={{ label: "Get Started Free", href: "/#get-started" }}
        secondary={{
          label: "See Chart Analysis",
          href: "/ai-trading-chart-analysis",
        }}
      />
    </>
  );
}
