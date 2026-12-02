import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import LegalDoc from "@/components/LegalDoc";

export const metadata: Metadata = pageMeta({
  path: "/terms-and-conditions",
  title: "Terms And Conditions",
  description:
    "The terms and conditions for using the Immediate AI trading platform. Your rights, our rules and the limits of the service.",
});

const SECTIONS = [
  {
    title: "Last Updated",
    body: ["These Terms And Conditions were last updated on November 30, 2026."],
  },
  {
    title: "Acceptance Of These Terms",
    body: [
      "By creating an account or using the Immediate AI platform, you agree to these Terms And Conditions. If you do not agree, please do not use the platform.",
    ],
  },
  {
    title: "Description Of The Service",
    body: [
      "Immediate AI is an analysis and research platform for traders. It provides AI market analysis, chart analysis, trading signals, a paper trading simulator, a strategy builder, risk management tools and backtesting.",
      "The platform does not execute trades on your behalf and does not provide financial advice. All trading decisions and their outcomes remain your responsibility.",
    ],
  },
  {
    title: "Your Account",
    body: [
      "You are responsible for keeping your login details safe and for everything that happens under your account. Tell us immediately if you believe your account has been compromised.",
      "You must be at least 18 years old to create an account.",
    ],
  },
  {
    title: "Acceptable Use",
    body: [
      "You agree not to misuse the platform. That includes attempting to break its security, reverse engineer it, overload it or use it for any unlawful purpose.",
      "You agree not to share paid features or accounts with people who have not subscribed.",
    ],
  },
  {
    title: "Intellectual Property",
    body: [
      "The platform, its design, its content and its software belong to Immediate AI or its licensors. You get a limited, personal license to use the platform. You may not copy, resell or redistribute any part of it.",
    ],
  },
  {
    title: "No Financial Advice",
    body: [
      "Nothing on the platform is financial, investment or tax advice. Analysis, signals and backtests are research tools only. They are not recommendations to buy or sell anything.",
      "Before making any trading decision, consider your own situation and, if needed, speak to a licensed professional.",
    ],
  },
  {
    title: "Disclaimers",
    body: [
      "The platform is provided as is and as available. We do not promise that it will be uninterrupted, error free or always accurate.",
      "Market data, analysis and signals may be delayed, incomplete or wrong. You use the platform at your own risk.",
    ],
  },
  {
    title: "Limitation Of Liability",
    body: [
      "To the maximum extent permitted by law, Immediate AI will not be liable for any losses you suffer from using the platform. That includes trading losses, lost profits and indirect damages.",
      "Trading involves substantial risk. You are responsible for every trade you make.",
    ],
  },
  {
    title: "Termination",
    body: [
      "You can close your account at any time. We may suspend or close accounts that breach these terms or misuse the platform.",
    ],
  },
  {
    title: "Changes To These Terms",
    body: [
      "We may update these terms from time to time. We will update the date at the top of this page when we do. Continued use of the platform after changes means you accept the updated terms.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Terms And Conditions"
        sub="Your rights, our rules and the limits of the service."
      />
      <LegalDoc sections={SECTIONS} />
    </>
  );
}
