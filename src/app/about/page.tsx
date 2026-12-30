import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = pageMeta({
  path: "/about",
  title: "About Us",
  description:
    "Learn what Immediate AI is, how the platform explains markets in plain language and why every tool keeps risk visible. Start with a free account.",
});

const NOT_LIST = [
  "It is not a broker. It never places trades for you.",
  "It is not financial advice. Nothing on this site tells you to buy or sell.",
  "It is not a promise of profit. No tool can guarantee market results.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Us"
        title="About Immediate AI"
        sub="Immediate AI is an analysis and research platform for traders who want a plan, not a guess."
      />

      <section className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <h2 className="font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                Why We Built Immediate AI
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-8 text-lg leading-relaxed text-mist">
                Most trading tools shout signals and leave you to work out why.
                Immediate AI goes the other way. It reads markets, explains what
                it sees in plain language and puts the risk beside every idea.
                Then you decide.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                Seven tools sit in one place: market analysis, chart analysis,
                trading signals, a paper trading simulator, a strategy builder,
                risk management and backtesting.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <h2 className="font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
              What Immediate AI Is And Is Not
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <div className="border-t border-white/8 pt-8">
                <h3 className="font-display text-xl font-medium">
                  What It Is
                </h3>
                <p className="mt-3 leading-relaxed text-mist">
                  A research platform. It helps you read markets, scan charts,
                  test strategies and plan each trade with the risk always
                  visible.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="border-t border-white/8 pt-8">
                <h3 className="font-display text-xl font-medium">
                  What It Is Not
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-mist marker:text-volt">
                  {NOT_LIST.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <Reveal>
              <h2 className="font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                How We Think About Risk
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={100}>
              <p className="text-lg leading-relaxed text-mist">
                Trading carries real risk. Prices can move against any plan and
                you can lose part or all of the money you trade with.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                Every tool on the platform works the same way. The analysis
                explains the setup, the risk note explains the downside, and
                the final call stays with you. Read our{" "}
                <Link
                  href="/risk-disclaimer"
                  className="font-semibold text-volt underline"
                >
                  Risk Disclaimer
                </Link>{" "}
                before you trade.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <h2 className="font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
                Start With Practice, Not Money
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-8 text-lg leading-relaxed text-mist">
                The easiest way to learn the platform is the paper trading
                simulator. You trade live market conditions with virtual funds,
                test ideas in backtesting and build a routine that makes sense
                to you.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg leading-relaxed text-mist">
                When you are ready, you choose what happens next. The platform
                never rushes you.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection
        title="See What Immediate AI Can Do For You"
        sub="Create a free account, try the paper trading simulator and read the analysis for yourself."
        primary={{ label: "Open Free Account", href: "/#get-started" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
