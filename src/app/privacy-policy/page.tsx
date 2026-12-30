import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import LegalDoc from "@/components/LegalDoc";

export const metadata: Metadata = pageMeta({
  path: "/privacy-policy",
  title: "Privacy Policy",
  description:
    "The Immediate AI privacy policy. What information we collect, how we use it and how we protect your data.",
});

const SECTIONS = [
  {
    title: "Last Updated",
    body: ["This Privacy Policy was last updated on December 30, 2026."],
  },
  {
    title: "Information We Collect",
    body: [
      "When you create an account, we collect the details you give us. That includes your name, email address and any preferences you set inside the platform.",
      "When you use the platform, we collect usage data. That includes the pages you visit, the tools you use and basic device information like browser type. This helps us fix problems and improve the product.",
      "We do not collect payment card details ourselves. Any payments are processed by a secure third party payment provider.",
    ],
  },
  {
    title: "How We Use Your Information",
    body: [
      "We use your information to run your account, deliver the platform and respond to your questions.",
      "We use usage data to improve the platform, fix bugs and understand which tools help traders most.",
      "We may send you service emails about your account and, with your consent, updates about the platform. You can opt out of marketing emails at any time.",
    ],
  },
  {
    title: "Cookies And Similar Technologies",
    body: [
      "We use cookies and similar technologies to keep you signed in, remember your preferences and understand how the platform is used.",
      "You can control cookies through your browser settings. Blocking some cookies may affect how the platform works.",
    ],
  },
  {
    title: "Analytics",
    body: [
      "We use Google Tag Manager to load Google Analytics 4 on this website. Google Analytics records how visitors use the site, such as the pages viewed, time spent on a page, approximate location derived from your IP address, and browser and device type. Google processes this data on our behalf so we can understand which pages help visitors and fix problems.",
      "We do not run advertising or remarketing pixels. We do not send your name, email address or phone number to Google Analytics. You can block analytics cookies in your browser settings and the website will still work.",
    ],
  },
  {
    title: "Lead Form And Service Providers",
    body: [
      "When you submit a form on this website, the details you enter (first name, last name, email address and phone number) are sent together with the page address to our lead management service provider so that your request can be processed and you can be contacted about registration.",
      "That provider processes the data on our instructions and only for that purpose.",
    ],
  },
  {
    title: "Market Data And Other Third Parties",
    body: [
      "The live price ticker and market table on the homepage load market data directly from public exchange data providers (Binance, with CoinGecko as a backup). Your browser contacts those providers directly, so they receive your IP address and basic request information as part of that request. We do not send your form details to them.",
    ],
  },
  {
    title: "How We Share Information",
    body: [
      "We do not sell your personal information. We do not share it with third parties for their marketing.",
      "We share information only with service providers who help us run the platform, such as hosting and payment providers. They process data only on our instructions.",
      "We may disclose information where required by law or to protect the safety and rights of our users.",
    ],
  },
  {
    title: "Data Security",
    body: [
      "Your account is protected with encrypted connections and secure sign in. We apply access controls so only authorized staff can view account data.",
      "No method of transmission over the internet is completely secure. We work hard to protect your data, but we cannot guarantee absolute security.",
    ],
  },
  {
    title: "Data Retention",
    body: [
      "We keep your account information for as long as your account is active. If you close your account, we delete or anonymize your data within a reasonable time, except where the law requires us to keep it.",
    ],
  },
  {
    title: "Your Rights",
    body: [
      "Depending on where you live, you may have rights to access, correct, delete or export your personal data. You can also object to certain processing.",
      "To exercise any of these rights, contact us and we will respond within the time required by law.",
    ],
  },
  {
    title: "Children's Privacy",
    body: [
      "The platform is not intended for anyone under the age of 18. We do not knowingly collect personal information from children.",
    ],
  },
  {
    title: "Changes To This Policy",
    body: [
      "We may update this policy from time to time. When we do, we will update the date at the top of this page. Continued use of the platform after changes means you accept the updated policy.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Privacy Policy"
        sub="What information we collect, how we use it and how we protect your data."
      />
      <LegalDoc sections={SECTIONS} />
    </>
  );
}
