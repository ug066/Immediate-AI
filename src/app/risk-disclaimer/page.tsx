import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import LegalDoc from "@/components/LegalDoc";

export const metadata: Metadata = pageMeta({
  path: "/risk-disclaimer",
  title: "Risk Disclaimer",
  description:
    "Read the Immediate AI risk disclaimer before you trade. Trading carries risk. AI tools cannot predict markets or guarantee profits.",
});

const SECTIONS = [
  {
    title: "Last Updated",
    body: ["This Risk Disclaimer was last updated on November 30, 2026."],
  },
  {
    title: "Trading Carries Substantial Risk",
    body: [
      "Trading in financial markets involves substantial risk of loss. Prices can move quickly and against your position. You can lose part or all of the money you trade with.",
      "Never trade with money you cannot afford to lose. Never trade with borrowed money unless you fully understand the risks involved.",
    ],
  },
  {
    title: "No Financial Advice",
    body: [
      "Immediate AI is an analysis and research platform. Nothing on this website or inside the platform is financial, investment or tax advice.",
      "Analysis, signals, backtests and any other output are research tools. They are not recommendations to buy or sell any asset. Every trading decision is yours alone.",
    ],
  },
  {
    title: "No Guaranteed Profits",
    body: [
      "No tool, bot, signal or platform can guarantee profits. Anyone who promises you guaranteed returns is misleading you.",
      "Past results, whether from backtests, paper trading or live trading, do not predict future results.",
    ],
  },
  {
    title: "Limitations Of AI Analysis",
    body: [
      "AI tools analyze data. They cannot see the future, read market sentiment perfectly or account for sudden news events.",
      "AI analysis can be wrong. Signals can fail. Patterns can break. Always review the reasoning behind any output and apply your own judgment.",
    ],
  },
  {
    title: "Backtesting Limitations",
    body: [
      "Backtesting shows how a strategy would have performed on historical data. Historical performance does not guarantee future performance.",
      "Backtests cannot fully replicate live conditions such as slippage, spreads, liquidity changes and your own emotions during real trades.",
    ],
  },
  {
    title: "Paper Trading Vs Live Trading",
    body: [
      "Paper trading uses virtual funds and does not involve real financial risk. Results on a paper account do not guarantee similar results with real money.",
      "Live trading involves real risk and real emotions. A plan that works on paper still needs careful risk management when real funds are involved.",
    ],
  },
  {
    title: "Your Responsibility",
    body: [
      "You are fully responsible for every trade you place and every loss you take. Do your own research, understand the assets you trade and know the risks before you commit capital.",
      "If you are unsure about any trading decision, speak to a licensed financial professional.",
    ],
  },
  {
    title: "Seek Professional Advice",
    body: [
      "This disclaimer does not cover every possible risk. Different markets, assets and strategies carry different risks.",
      "Consider speaking to a qualified advisor about your financial situation before you start trading.",
    ],
  },
];

export default function RiskDisclaimerPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Risk Disclaimer"
        sub="Read this before you trade. AI tools cannot predict markets or guarantee profits."
      />
      <LegalDoc sections={SECTIONS} />
    </>
  );
}
