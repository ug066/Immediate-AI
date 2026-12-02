import type { Metadata } from "next";
import Link from "next/link";
import { seo } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import HeroBanner from "@/components/HeroBanner";
import HeroVideo from "@/components/HeroVideo";
import MarketTicker from "@/components/MarketTicker";
import MarketTable from "@/components/MarketTable";
import FaqList from "@/components/FaqList";
import LeadForm from "@/components/LeadForm";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "AI Trading Platform And Trading Bot For Global Traders",
  description:
    "Immediate AI is an AI trading platform with market analysis, chart analysis, trading signals, paper trading, a strategy builder and backtesting. Trade with a plan, not a guess.",
  ...seo("/"),
};

const FEATURES = [
  {
    title: "AI Market Analysis",
    blurb:
      "Scans price action, volume and momentum across your markets and gives you a plain language read on what is happening right now.",
    href: "/ai-trading-platform",
    icon: "pulse",
  },
  {
    title: "AI Chart Analysis",
    blurb:
      "Spots patterns, trends and key levels so you know exactly what to look at next. No more squinting at charts for hours.",
    href: "/ai-trading-chart-analysis",
    icon: "candles",
  },
  {
    title: "Backtesting Of Strategies",
    blurb:
      "Replays your strategy against years of historical data so you see how it would have handled past markets.",
    href: "/automated-trading-system",
    icon: "history",
  },
  {
    title: "Paper Trading Simulator",
    blurb:
      "Trade live market conditions with virtual funds. Build habits and confidence before you risk a single real dollar.",
    href: "/#get-started",
    icon: "banknote",
  },
  {
    title: "Strategy Builder",
    blurb:
      "Turns your rules into a repeatable system. Set entries, exits and risk limits your way. No coding needed.",
    href: "/automated-trading-software",
    icon: "sliders",
  },
  {
    title: "Risk Management",
    blurb:
      "Sizes your positions, sets your stops and shows your exposure before you click. Small losses stay small.",
    href: "/risk-disclaimer",
    icon: "shield",
  },
  {
    title: "AI Trading Signals",
    blurb:
      "Flags setups that match your strategy, with plain language reasoning attached. Ideas to review, never promises of profit.",
    href: "/ai-trading-assistant",
    icon: "bolt",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Create Your Account",
    text: "Sign up in minutes. Your free paper trading account is ready the moment you log in.",
  },
  {
    num: "02",
    title: "Build And Test Your Approach",
    text: "Use AI analysis, the strategy builder and backtesting to shape an approach you actually understand.",
  },
  {
    num: "03",
    title: "Trade With A Plan",
    text: "Apply your rules with signals and risk tools beside you. Review results and improve over time.",
  },
];

const REASONS = [
  {
    num: "01",
    title: "Plain Language Reads",
    text: "No jargon walls. Every analysis and signal comes with a reason you can understand in seconds.",
  },
  {
    num: "02",
    title: "Zero Risk Practice",
    text: "Paper trading lets you test real market conditions with virtual funds. Mistakes cost nothing.",
  },
  {
    num: "03",
    title: "Full Control",
    text: "The platform reads, scans and tests. You approve every action. Nothing happens without you.",
  },
  {
    num: "04",
    title: "Risk Always Visible",
    text: "Exposure numbers and stop levels sit beside every idea. You always know the downside.",
  },
];

const REVIEWS = [
  {
    quote:
      "I spent a year guessing before this. The chart analysis alone saved me hours every day.",
    name: "Marcus T.",
    role: "Day Trader",
  },
  {
    quote:
      "Paper trading taught me more in a month than YouTube did in a year.",
    name: "Aisha K.",
    role: "Beginner Trader",
  },
  {
    quote:
      "The risk checks stopped my worst habit. I finally know my exposure before I click.",
    name: "Daniel R.",
    role: "Swing Trader",
  },
  {
    quote:
      "Signals come with reasons. I check them against my own plan and decide for myself.",
    name: "Sofia M.",
    role: "Part Time Trader",
  },
];

const SECURITY = [
  {
    icon: "lock",
    title: "Encrypted Connections",
    text: "Your account and data travel over encrypted connections from the moment you sign in.",
  },
  {
    icon: "eye",
    title: "No Data Selling",
    text: "We do not sell your data or share it with third parties for marketing. Full stop.",
  },
  {
    icon: "shield",
    title: "Transparent Risk Notes",
    text: "Every signal and analysis carries its risk clearly. We never hide the downside.",
  },
  {
    icon: "chat",
    title: "Real People On Support",
    text: "Questions get answered by real people. Read our terms before you start.",
  },
];

const FAQS = [
  {
    q: "What Is Immediate AI?",
    a: "Immediate AI is an AI trading platform that combines market analysis, chart analysis, trading signals, a paper trading simulator, a strategy builder, risk management and backtesting in one place. You make every trading decision. The platform helps you make it with a plan.",
  },
  {
    q: "Do I Need Trading Experience To Start?",
    a: "No. The platform is built for beginners and experienced traders alike. Start with paper trading, read the plain language analysis and build your habits before risking real money.",
  },
  {
    q: "Can The Platform Trade For Me Automatically?",
    a: "The platform automates analysis, scanning and testing. Trade execution always stays in your hands. You review every signal and approve every action.",
  },
  {
    q: "Do AI Signals Guarantee Profits?",
    a: "No. No signal, bot or platform can guarantee profits. Signals are research ideas with risk notes attached. Markets can always move against any plan.",
  },
  {
    q: "Is There A Free Plan?",
    a: "Yes. You can start free with the paper trading simulator and daily market reads. Upgrade when you are ready for more depth.",
  },
  {
    q: "How Do I Learn Chart Analysis?",
    a: "Start with our AI trading chart analysis tools. They mark patterns, levels and indicators and explain them in plain English. Read more on our chart analysis page.",
  },
];

function FeatureIcon({ name, size = 22 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#a8760a",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (name === "pulse") {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M3 12h4l3-8 4 16 3-8h4" />
      </svg>
    );
  }
  if (name === "candles") {
    return (
      <svg {...common} aria-hidden="true">
        <line x1="8" y1="6" x2="8" y2="18" />
        <rect x="5" y="9" width="6" height="5" rx="1" />
        <line x1="16" y1="4" x2="16" y2="16" />
        <rect x="13" y="7" width="6" height="5" rx="1" />
      </svg>
    );
  }
  if (name === "history") {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M3 12a9 9 0 1 0 3-6.7" />
        <path d="M3 4v4h4" />
        <path d="M12 8v4l3 2" />
      </svg>
    );
  }
  if (name === "banknote") {
    return (
      <svg {...common} aria-hidden="true">
        <rect x="3" y="7" width="18" height="10" rx="2" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M6 10v.01M18 14v.01" />
      </svg>
    );
  }
  if (name === "sliders") {
    return (
      <svg {...common} aria-hidden="true">
        <line x1="4" y1="7" x2="20" y2="7" />
        <circle cx="9" cy="7" r="2" />
        <line x1="4" y1="17" x2="20" y2="17" />
        <circle cx="15" cy="17" r="2" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden="true">
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    </svg>
  );
}

function SecurityIcon({ name }: { name: string }) {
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
  if (name === "lock") {
    return (
      <svg {...common} aria-hidden="true">
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    );
  }
  if (name === "eye") {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
        <line x1="4" y1="4" x2="20" y2="20" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden="true">
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L4 20l1.1-4.3A8.5 8.5 0 1 1 21 11.5Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* 1. HERO: centered type + dashboard screen */}
      <section className="relative my-[50px] flex min-h-svh flex-col justify-center overflow-hidden pt-[76px]">
        <div
          className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-volt/10 blur-[140px]"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 right-[-160px] h-[360px] w-[360px] rounded-full bg-iris/10 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-6 text-center lg:px-10">
          <Reveal>
            <p className="label">Immediate AI · AI Trading Platform</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mx-auto mt-7 max-w-5xl font-display text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1.05] tracking-tight">
              <span className="text-volt">Immediate AI</span> Turns Market
              Noise Into A Clear Trading Plan
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-mist md:text-xl">
              Read markets in plain language, test ideas with zero risk and
              follow signals that explain themselves. You make every call. Our
              AI does the heavy reading.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/ai-trading-platform" className="btn btn-volt">
                Start Trading Now{" "}
                <span className="arr" aria-hidden="true">→</span>
              </Link>
              <Link href="/#get-started" className="btn btn-ghost">
                Try Paper Trading Free
              </Link>
            </div>
            <p className="mt-6 text-sm text-mist/80">
              Free paper trading account included. No credit card. No rush.
            </p>
          </Reveal>
        </div>

        <div className="relative mx-auto mt-14 w-full max-w-7xl px-6 md:mt-16 lg:px-10">
          <Reveal delay={300}>
            <HeroBanner />
          </Reveal>
        </div>
      </section>

      <HeroVideo />

      <MarketTicker />

      {/* 2. WHAT IS: editorial with giant outline number */}
      <section
        id="what-is"
        className="relative overflow-hidden border-t border-white/5"
      >
        <div
          className="absolute right-[-140px] top-[-100px] h-[360px] w-[360px] rounded-full bg-volt/8 blur-[130px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-28 lg:grid-cols-12 lg:px-10 lg:py-36">
          <div className="lg:col-span-3">
            <Reveal>
              <span className="outline-num floaty block font-display text-[9rem] font-semibold leading-none md:text-[12rem]">
                7
              </span>
              <p className="mt-6 text-sm uppercase tracking-[0.2em] text-mist">
                Tools. One Platform.
                <br />
                Zero Guesswork.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-9">
            <Reveal>
              <p className="label">What Is Immediate AI</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-tight md:text-5xl">
                What Is Immediate AI?
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              <Reveal delay={160}>
                <p className="text-lg leading-relaxed text-mist">
                  Immediate AI is an AI trading platform for traders who are
                  tired of guessing. It brings seven tools together so you can
                  read markets, test ideas and manage risk from one place.
                </p>
              </Reveal>
              <Reveal delay={230}>
                <p className="text-lg leading-relaxed text-mist">
                  Analysis explains what the market is doing. Charts mark the
                  levels that matter. Signals arrive with reasons. And nothing
                  executes without your approval.
                </p>
              </Reveal>
            </div>
            <Reveal delay={300}>
              <Link
                href="/ai-trading-platform"
                className="mt-10 inline-flex items-center gap-3 font-semibold text-volt transition-colors hover:text-paper"
              >
                Read More About Our AI Trading Platform{" "}
                <span className="arr text-xl" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. FEATURES: zigzag rows */}
      <section id="features" className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="label">Features</p>
              <h2 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight md:text-5xl">
                Seven Tools That Turn Noise Into Clarity
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-sm leading-relaxed text-mist">
                Every tool answers the same question. What should I do next,
                and why?
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => {
              const featured = i === 0;
              return (
                <Reveal
                  key={f.title}
                  delay={i * 60}
                  className={featured ? "md:col-span-2" : ""}
                >
                  <Link
                    href={f.href}
                    className={`group flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-volt/40 hover:bg-white/[0.04] ${
                      featured ? "md:p-9" : ""
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center rounded-xl bg-volt/10 transition-colors duration-300 group-hover:bg-volt/15 ${
                        featured ? "h-14 w-14" : "h-12 w-12"
                      }`}
                    >
                      <FeatureIcon
                        name={f.icon}
                        size={featured ? 26 : 22}
                      />
                    </span>
                    <h3
                      className={`mt-6 font-display font-semibold ${
                        featured ? "text-2xl" : "text-xl"
                      }`}
                    >
                      {f.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-mist">{f.blurb}</p>
                    <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-volt opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                      Learn More{" "}
                      <span
                        className="arr inline-block transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-10 text-sm leading-relaxed text-mist/70">
            Signals and analysis are research tools. They are not financial
            advice and they never promise profit.
          </p>
        </div>
      </section>

      {/* 4. HOW IT WORKS: horizontal timeline */}
      <section id="how-it-works" className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <Reveal>
            <p className="label">How It Works</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-tight md:text-5xl">
              From Sign Up To First Trade In Three Steps
            </h2>
          </Reveal>

          <div className="relative mt-24 grid gap-14 md:grid-cols-3 md:gap-10">
            <div
              className="absolute left-0 right-0 top-[7px] hidden h-px bg-white/10 md:block"
              aria-hidden="true"
            />
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <div className="relative">
                  <span
                    className="relative z-10 block h-4 w-4 rounded-full bg-volt ring-4 ring-volt/15"
                    aria-hidden="true"
                  />
                  <div
                    className={
                      i === 0 ? "mt-8" : i === 1 ? "mt-8 md:mt-20" : "mt-8 md:mt-12"
                    }
                  >
                    <p className="text-sm font-semibold text-volt">
                      Step {s.num}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold">
                      {s.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-mist">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GET STARTED: dark band with white text and form */}
      <section
        id="get-started"
        className="relative overflow-hidden border-t border-[#ffffff]/10 bg-[#0c0e12]"
      >
        <div
          className="absolute -right-32 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#ffb806]/10 blur-[130px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#ffb806]">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#ffb806]" />
                  Get Started
                </p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-[#ffffff] md:text-6xl">
                  Join <span className="text-[#ffb806]">Now</span>
                </h2>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-8 max-w-lg text-lg leading-relaxed text-[#b9b7ae]">
                  Start free and stay free until you are ready. Your paper
                  trading account opens the moment you sign in. Practice with
                  virtual funds, test your strategies and only move to real
                  markets when your plan proves itself.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={150}>
                <LeadForm
                  panel
                  dark
                  formName="home-lead-form"
                  submitLabel="Create Free Account"
                />
              </Reveal>
              <Reveal delay={250}>
                <p className="mt-8 text-sm leading-relaxed text-[#8a8880]">
                  By creating an account you agree to our{" "}
                  <Link
                    href="/terms-and-conditions"
                    className="font-semibold text-[#ffb806] underline"
                  >
                    Terms And Conditions
                  </Link>
                  . Trading carries risk. See our{" "}
                  <Link
                    href="/risk-disclaimer"
                    className="font-semibold text-[#ffb806] underline"
                  >
                    Risk Disclaimer
                  </Link>{" "}
                  before you start.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LIVE MARKET DATA: dark band with sparkline table */}
      <section
        id="markets"
        className="relative overflow-hidden border-t border-[#ffffff]/10 bg-[#0c0e12]"
      >
        <div
          className="absolute -left-32 top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-[#ffb806]/8 blur-[130px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#ffb806]">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#ffb806]" />
                Live Market Data
              </p>
              <h2 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight text-[#ffffff] md:text-5xl">
                The Markets You Follow, In One View
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-sm leading-relaxed text-[#b9b7ae]">
                Track the assets that matter to you. AI analysis works on top
                of this data so every read starts from the same clear view.
              </p>
            </Reveal>
          </div>
          <Reveal delay={150} className="mt-14">
            <MarketTable />
          </Reveal>
        </div>
      </section>

      {/* 7. WHY: four columns with dividers */}
      <section id="why" className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <Reveal>
            <p className="label">Why Immediate AI</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-tight md:text-5xl">
              Why Immediate AI?
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-12 md:grid-cols-4 md:gap-0">
            {REASONS.map((r, i) => (
              <Reveal key={r.title} delay={i * 80}>
                <div
                  className={`md:py-2 ${
                    i > 0
                      ? "md:border-l md:border-white/8 md:pl-8"
                      : "md:pr-8"
                  }`}
                >
                  <span className="font-display text-6xl font-semibold text-volt/70">
                    {r.num}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold">
                    {r.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    {r.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SECURITY: icon strip */}
      <section id="security" className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="label">Security And Trust</p>
              <h2 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight md:text-5xl">
                Your Data Stays Yours
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <Link
                href="/privacy-policy"
                className="inline-flex items-center gap-3 font-semibold text-volt transition-colors hover:text-paper"
              >
                Read Our Privacy Policy{" "}
                <span className="arr text-xl" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-4 md:gap-10">
            {SECURITY.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="border-t border-white/8 pt-8">
                  <SecurityIcon name={s.icon} />
                  <h3 className="mt-6 font-display text-lg font-semibold">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. REVIEWS: moving marquee of quotes */}
      <section
        id="reviews"
        className="relative overflow-hidden border-t border-white/5 py-28"
      >
        <div
          className="absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris/8 blur-[140px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="label">What Traders Say</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight md:text-5xl">
              Real Words From Real Traders
            </h2>
          </Reveal>

          <div className="marquee mt-16">
            <div className="marquee-track">
              {[0, 1].map((n) => (
                <ul
                  key={n}
                  aria-hidden={n === 1}
                  className="flex shrink-0 gap-12 pr-12"
                >
                  {REVIEWS.map((r) => (
                    <li
                      key={r.name}
                      className="w-[400px] shrink-0 border-t border-white/8 pt-6"
                    >
                      <p className="text-volt" aria-label="Five star review">
                        ★★★★★
                      </p>
                      <p className="mt-5 text-lg leading-relaxed text-paper/85">
                        {r.quote}
                      </p>
                      <p className="mt-5 text-sm text-mist">
                        <span className="font-semibold text-paper/90">
                          {r.name}
                        </span>{" "}
                        · {r.role}
                      </p>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQS: sticky heading + accordion */}
      <section id="faq" className="border-t border-white/5 bg-coal">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <p className="label">FAQs</p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 font-display text-4xl font-semibold leading-tight md:text-5xl">
                  Questions Traders Ask Us Most
                </h2>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-8 max-w-xs leading-relaxed text-mist">
                  Still curious? Read our Risk Disclaimer before you start
                  trading.
                </p>
                <Link
                  href="/risk-disclaimer"
                  className="mt-4 inline-flex items-center gap-3 font-semibold text-volt transition-colors hover:text-paper"
                >
                  Read Risk Disclaimer{" "}
                  <span className="arr text-xl" aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={FAQS} />
          </div>
        </div>
      </section>

      {/* 11. CTA */}
      <CTASection
        id="cta"
        title="Your Next Trade Starts With A Plan"
        sub="Create a free account, explore the platform and see if Immediate AI fits the way you trade."
        primary={{ label: "Start Trading Now", href: "/ai-trading-platform" }}
        secondary={{
          label: "Learn Chart Analysis",
          href: "/ai-trading-chart-analysis",
        }}
      />
    </>
  );
}
