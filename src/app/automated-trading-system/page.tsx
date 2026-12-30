import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LongForm from "@/components/LongForm";
import { SYSTEM_DEEP_DIVE } from "@/content/deepDives";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = pageMeta({
  path: "/automated-trading-system",
  title: "Automated Trading System: How It Works",
  description:
    "What is an automated trading system? Learn the five parts of a rule-based system, how to design and test rules, and the mistakes that break most systems.",
});

const PARTS = [
  {
    num: "01",
    title: "Signals Scan The Market",
    text: "The system watches the markets you follow and flags setups that match your strategy.",
  },
  {
    num: "02",
    title: "Your Rules Do The Filtering",
    text: "The strategy builder turns your entries, exits and risk limits into a repeatable system.",
  },
  {
    num: "03",
    title: "Backtests Check The History",
    text: "Before anything goes live, the system replays your rules against years of past data.",
  },
  {
    num: "04",
    title: "Risk Checks Run First",
    text: "Position size, stops and exposure are calculated before you click.",
  },
  {
    num: "05",
    title: "You Approve Every Trade",
    text: "The system prepares everything. The final call is always yours.",
  },
];

const FAQS = [
  {
    q: "Will The Automated Trading System Trade For Me?",
    a: "It automates scanning, analysis and testing. Trade execution stays in your hands. You review every signal and approve every action.",
  },
  {
    q: "Do I Need To Code To Use This System?",
    a: "No. The strategy builder works with plain controls. You set your rules in simple language and the system handles the rest.",
  },
  {
    q: "How Does Backtesting Fit Into The System?",
    a: "Backtesting replays your strategy against historical data so you can see how it would have handled past conditions. It helps you find weak points before they cost you money.",
  },
  {
    q: "Is An Automated Trading System Safe?",
    a: "Safety comes from rules, not promises. This system is built around risk checks, stops and full control in your hands. Read our Risk Disclaimer for the full picture.",
  },
];

export default function AutomatedTradingSystemPage() {
  return (
    <>
      <PageHero
        label="Automated Trading System"
        title={
          <>
            Automated Trading Systems,{" "}
            <span className="font-serif text-volt">
              Explained
            </span>
          </>
        }
        sub="What an automated trading system is, the five parts every system needs, and how to design and test rules that hold up. You approve every trade."
      />

      <section className="border-t border-white/5">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <Reveal>
              <p className="label">The Basics</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                What Is An Automated Trading System?
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 text-lg leading-relaxed text-mist">
                An automated trading system is software that handles the
                repetitive parts of trading for you. Scanning markets, checking
                charts, testing strategies and calculating risk. The work that
                used to take hours now happens in seconds.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                A good system does not replace your judgment. It feeds your
                judgment with better information. That is how Immediate AI
                builds it.
              </p>
            </Reveal>
          </div>
          <div>
            <Reveal delay={120}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/immediateai-img02.avif"
                alt="Automated trading system in action"
                loading="lazy"
                decoding="async"
                className="h-full min-h-[280px] w-full rounded-2xl border border-black/10 object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <p className="label">How The System Works</p>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              Five Parts. One Working System.
            </h2>
          </Reveal>
          <div className="mt-14">
            {PARTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <div className="grid gap-4 border-t border-white/8 py-9 md:grid-cols-12 md:items-baseline">
                  <span className="font-serif text-2xl text-volt md:col-span-2">
                    {p.num}
                  </span>
                  <h3 className="font-display text-2xl font-medium md:col-span-4">
                    {p.title}
                  </h3>
                  <p className="leading-relaxed text-mist md:col-span-6">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-white/8" />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/5">
        <div
          className="absolute left-1/2 top-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/8 blur-[130px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center md:py-36">
          <Reveal>
            <p className="font-serif text-2xl leading-tight text-paper sm:text-4xl md:text-6xl">
              Automation should never mean autopilot.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-mist">
              Markets punish traders who stop paying attention. This system
              automates the busywork so you can focus on the decisions. The
              final click is always yours.
            </p>
          </Reveal>
        </div>
      </section>

      <LongForm {...SYSTEM_DEEP_DIVE} />

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <p className="label">Common Questions</p>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              Automated Trading System FAQs
            </h2>
          </Reveal>
          <div className="mt-12">
            <FaqList items={FAQS} />
          </div>
          <Reveal delay={150}>
            <p className="mt-10 text-sm leading-relaxed text-mist">
              Automation does not remove risk. Markets can move against any
              system. Read our{" "}
              <Link href="/risk-disclaimer" className="text-volt hover:underline">
                Risk Disclaimer
              </Link>{" "}
              before you trade.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Put The System To Work For You"
        sub="Start free with paper trading and watch the system scan, test and check while you learn."
        primary={{ label: "Get Started Free", href: "/#get-started" }}
        secondary={{
          label: "See The Software",
          href: "/automated-trading-software",
        }}
      />
    </>
  );
}
