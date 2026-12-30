import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = pageMeta({
  path: "/faq",
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Immediate AI, its tools, pricing and risk. Read the answers, then open your free account.",
});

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
  {
    q: "Do I Need Coding Skills To Use The Platform?",
    a: "No. The strategy builder uses plain controls instead of code. You set your rules in simple language and the platform does the rest.",
  },
  {
    q: "Can AI Chart Analysis Predict Prices?",
    a: "No. No tool can predict prices. Chart analysis highlights patterns, levels and conditions so you can make informed decisions. Markets can always surprise you.",
  },
  {
    q: "Does The Platform Replace My Own Analysis?",
    a: "It should not. Think of the AI trading analyzer as a research partner. It does the scanning so you can spend your time on decisions.",
  },
  {
    q: "How Is My Information Handled?",
    a: "See our Privacy Policy for what we collect, how we use it and which service providers help us run the site.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        label="FAQ"
        title="Questions Traders Ask Us Most"
        sub="Short answers on the platform, the signals and the risk. If your question is not here, contact us and a real person will reply."
      />
      <section>
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <FaqList items={FAQS} />
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-mist/70">
            Signals and analysis are research tools. They are not financial
            advice and they never promise profit. Read our{" "}
            <Link href="/risk-disclaimer" className="text-volt hover:underline">
              Risk Disclaimer
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="text-volt hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
      <CTASection
        title="Still Have A Question?"
        sub="Create a free account, explore the platform and see if Immediate AI fits the way you trade."
        primary={{ label: "Open Free Account", href: "/#get-started" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
