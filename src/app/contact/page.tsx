import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Contact | Talk To The Immediate AI Team",
  description:
    "Questions about the Immediate AI trading platform or ready to start? Leave your details and our team will reach out within one business day.",
  ...seo("/contact"),
};

const INFO = [
  {
    title: "Email",
    value: "support@immediateai.com",
    href: "mailto:support@immediateai.com",
  },
  {
    title: "Community",
    value: "Discord, link shared in your dashboard",
    href: null,
  },
  {
    title: "Response Time",
    value: "Within one business day",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Talk To A Human"
        sub="Questions about the platform or ready to start? Leave your details and our team will reach out within one business day."
      />

      <section>
        <div className="mx-auto grid max-w-7xl gap-20 px-6 py-24 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label">Reach Us</p>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-10">
                {INFO.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col gap-2 border-b border-white/8 py-6 md:flex-row md:items-baseline md:justify-between"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.24em] text-mist">
                      {item.title}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-display text-xl font-semibold text-paper transition-colors hover:text-volt md:text-2xl"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-lg text-paper/90">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-10 max-w-md leading-relaxed text-mist">
                We read every message. Billing, technical or just curiosity, a
                real person answers. We never give financial advice.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={120}>
              <LeadForm
                panel
                formName="contact-form"
                submitLabel="Submit Request"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
