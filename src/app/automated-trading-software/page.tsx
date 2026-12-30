import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LongForm from "@/components/LongForm";
import { SOFTWARE_DEEP_DIVE } from "@/content/deepDives";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = pageMeta({
  path: "/automated-trading-software",
  title: "Automated Trading Software & Tools",
  description:
    "Automated trading software that scans markets, marks charts, backtests and checks risk in plain language. See the tools and how to choose software safely.",
});

const COMPARISON = [
  {
    side: "Guessing",
    items: [
      "You enter on a feeling",
      "You find the risk after the trade",
      "You learn from losses only",
    ],
    tone: "text-coral",
  },
  {
    side: "Trading Software",
    items: [
      "You enter on rules you set",
      "Risk is calculated before the trade",
      "You learn on paper first, for free",
    ],
    tone: "text-volt",
  },
];

const TOOLS = [
  "AI market analysis in plain language",
  "AI chart analysis with marked levels",
  "AI trading signals with reasons attached",
  "A paper trading simulator with virtual funds",
  "A strategy builder that needs no code",
  "Backtesting against years of history",
  "Risk management checks before every entry",
];

const FAQS = [
  {
    q: "Do I Need To Install The Software?",
    a: "No. Immediate AI runs in your browser on any device. Log in and your workspace follows you.",
  },
  {
    q: "Is AI Trading Software Good For Beginners?",
    a: "Yes. Paper trading and plain language analysis are built for people learning the market. You never need to code or decode indicators.",
  },
  {
    q: "Does The Software Promise Profits?",
    a: "No. No software can promise profits. This software promises clarity. The rest depends on your plan, your risk rules and the market.",
  },
  {
    q: "How Is This Different From Signal Spam Apps?",
    a: "Most apps flood you with alerts and hope. This software explains every signal, checks its risk and leaves the decision to you.",
  },
];

export default function AutomatedTradingSoftwarePage() {
  return (
    <>
      <PageHero
        label="Automated Trading Software"
        title={
          <>
            Automated Trading Software That{" "}
            <span className="font-serif text-volt">Explains Itself</span>
          </>
        }
        sub="Every alert comes with a reason. Every risk is shown before you click. AI trading software built for traders, not gamblers."
      />

      <section className="border-t border-white/5">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <Reveal>
              <p className="label">The Basics</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                What Is Automated Trading Software?
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 text-lg leading-relaxed text-mist">
                Automated trading software handles the parts of trading that
                repeat. Scanning markets, marking charts, checking risk and
                testing strategies. The parts that eat your hours.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                Good AI trading software does one more thing. It explains
                itself. Every finding arrives in plain language so you know
                what you are looking at and why it matters.
              </p>
            </Reveal>
          </div>
          <div>
            <Reveal delay={120}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/immediateai-img04.avif"
                alt="Automated trading software in action"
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
            <p className="label">The Difference</p>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              AI Trading Software Vs Guessing
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-20">
            {COMPARISON.map((c, i) => (
              <Reveal key={c.side} delay={i * 120}>
                <div className="border-t border-white/8 pt-8">
                  <p className={`font-display text-2xl font-medium ${c.tone}`}>
                    {c.side}
                  </p>
                  <ul className="mt-8 space-y-6">
                    {c.items.map((item) => (
                      <li key={item} className="flex gap-4 leading-relaxed text-mist">
                        <span
                          className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${
                            i === 0 ? "bg-coral" : "bg-volt"
                          }`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="label">Inside The Software</p>
                <h2 className="mt-6 font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                  Seven Tools In One Place
                </h2>
              </Reveal>
              <Reveal delay={150}>
                <Link
                  href="/ai-trading-platform"
                  className="mt-10 inline-flex items-center gap-3 font-semibold text-volt transition-colors hover:text-paper"
                >
                  See The Full Platform{" "}
                  <span className="arr text-xl" aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <ul>
                {TOOLS.map((t, i) => (
                  <Reveal key={t} delay={i * 50}>
                    <li className="flex items-baseline gap-5 border-t border-white/8 py-5">
                      <span className="font-serif text-lg text-volt">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-lg text-paper/90">{t}</span>
                    </li>
                  </Reveal>
                ))}
                <div className="border-t border-white/8" />
              </ul>
            </div>
          </div>
        </div>
      </section>

      <LongForm {...SOFTWARE_DEEP_DIVE} />

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <p className="label">Common Questions</p>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              Automated Trading Software FAQs
            </h2>
          </Reveal>
          <div className="mt-12">
            <FaqList items={FAQS} />
          </div>
          <Reveal delay={150}>
            <p className="mt-10 text-sm leading-relaxed text-mist">
              Software helps you trade with more information. It cannot remove
              market risk. Read our{" "}
              <Link href="/risk-disclaimer" className="text-volt hover:underline">
                Risk Disclaimer
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Trade With Tools That Explain Themselves"
        sub="Open a free account and see what clear trading software feels like. Paper trading included from day one."
        primary={{ label: "Get Started Free", href: "/#get-started" }}
        secondary={{
          label: "Meet The AI Assistant",
          href: "/ai-trading-assistant",
        }}
      />
    </>
  );
}
