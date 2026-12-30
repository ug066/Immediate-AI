import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LongForm from "@/components/LongForm";
import { PLATFORM_DEEP_DIVE } from "@/content/deepDives";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import ChartLine from "@/components/ChartLine";
import FaqList from "@/components/FaqList";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = pageMeta({
  path: "/ai-trading-platform",
  title: "AI Trading Platform: Plan Every Trade",
  description:
    "An AI trading platform with market analysis, chart analysis, signals, paper trading and backtesting in one place. You stay in control of every trade.",
});

const TOOLS = [
  {
    title: "AI Market Analysis",
    text: "Plain language reads on what is moving and why.",
    href: "/ai-trading-platform",
  },
  {
    title: "AI Chart Analysis",
    text: "Patterns, levels and indicators explained in English.",
    href: "/ai-trading-chart-analysis",
  },
  {
    title: "AI Trading Signals",
    text: "Setup ideas with reasons and risk notes attached.",
    href: "/ai-trading-assistant",
  },
  {
    title: "Paper Trading Simulator",
    text: "Virtual funds, real market conditions, zero risk.",
    href: "/#get-started",
  },
  {
    title: "Strategy Builder",
    text: "Turn your rules into a system you can repeat.",
    href: "/automated-trading-software",
  },
  {
    title: "Backtesting",
    text: "Test strategies against years of historical data.",
    href: "/automated-trading-system",
  },
  {
    title: "Risk Management",
    text: "Position size, stops and exposure before you click.",
    href: "/risk-disclaimer",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Open Your Free Account",
    text: "Sign up and get your paper trading account the same minute.",
  },
  {
    num: "02",
    title: "Read And Practice",
    text: "Follow the analysis, test the signals and build your strategy on paper.",
  },
  {
    num: "03",
    title: "Trade With Your Rules",
    text: "Move to real markets only when your plan has proven itself.",
  },
];

const FAQS = [
  {
    q: "Is Immediate AI Free To Try?",
    a: "Yes. You can start free with the paper trading simulator and daily market reads. No credit card and no trial clock.",
  },
  {
    q: "Do I Need Coding Skills To Use This AI Trading Platform?",
    a: "No. The strategy builder uses plain controls instead of code. You set your rules in simple language and the platform does the rest.",
  },
  {
    q: "Can The Platform Trade For Me Automatically?",
    a: "Immediate AI automates reading, scanning and testing. Trade execution always stays in your hands. You approve every action.",
  },
  {
    q: "Is This A Good Automated Trading Platform For Beginners?",
    a: "Yes. Beginners start with paper trading and plain language analysis. You learn the market before risking anything real.",
  },
];

export default function AITradingPlatformPage() {
  return (
    <>
      <PageHero
        label="AI Trading Platform"
        title={
          <>
            An AI Trading Platform Built For{" "}
            <span className="font-serif text-volt">Clear Decisions</span>
          </>
        }
        sub="Immediate AI reads markets, explains charts and tests your ideas. You make every call. Our AI does the heavy reading."
      />

      <section className="border-t border-white/5">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <Reveal>
              <p className="label">The Basics</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                What Is An AI Trading Platform?
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 text-lg leading-relaxed text-mist">
                An AI trading platform is software that uses artificial
                intelligence to help you understand markets before you trade.
                Instead of staring at raw charts and hoping, you get plain
                language reads, setup ideas and risk checks in one place.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                The good ones share one habit. They explain everything.
                Immediate AI was built that way from day one.
              </p>
            </Reveal>
          </div>
          <div>
            <Reveal delay={120}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/immediateai-img03.avif"
                alt="AI trading platform market analysis"
                loading="lazy"
                decoding="async"
                className="h-full min-h-[280px] w-full rounded-2xl border border-black/10 object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <p className="label">Platform Tools</p>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              What You Get Inside The Platform
            </h2>
          </Reveal>
          <div className="mt-14">
            {TOOLS.map((t, i) => (
              <Reveal key={t.title} delay={i * 50}>
                <div className="grid gap-3 border-t border-white/8 py-7 md:grid-cols-12 md:items-baseline">
                  <span className="font-serif text-xl text-volt md:col-span-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Link
                    href={t.href}
                    className="font-display text-xl font-medium transition-colors hover:text-volt md:col-span-5"
                  >
                    {t.title}
                  </Link>
                  <p className="leading-relaxed text-mist md:col-span-5">
                    {t.text}
                  </p>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-white/8" />
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label">How It Works</p>
              <h2 className="mt-6 font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                Three Steps To A Working Plan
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
              <ChartLine />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label">Automation With Control</p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                An Automated Trading Platform That Does Not Trade Without You
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 text-lg leading-relaxed text-mist">
                Automation is powerful. Autopilot is dangerous. Immediate AI
                automates the reading, the scanning and the testing. You
                approve every trade and stay in control of every risk.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                That balance is what makes this platform different. The machine
                does the busywork. The decisions stay human.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <LongForm {...PLATFORM_DEEP_DIVE} />

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <p className="label">Common Questions</p>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              AI Trading Platform FAQs
            </h2>
          </Reveal>
          <div className="mt-12">
            <FaqList items={FAQS} />
          </div>
        </div>
      </section>

      <CTASection
        title="Ready To Trade With A Clearer View?"
        sub="Open a free account, practice on paper and see if this AI trading platform fits the way you trade."
        primary={{ label: "Get Started Free", href: "/#get-started" }}
        secondary={{
          label: "Explore Chart Analysis",
          href: "/ai-trading-chart-analysis",
        }}
      />
    </>
  );
}
