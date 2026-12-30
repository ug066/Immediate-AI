import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = pageMeta({
  path: "/thank-you",
  title: "Thank You",
  description: "Thanks for contacting Immediate AI.",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pt-[76px] text-center">
      <div
        className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/10 blur-[150px]"
        aria-hidden="true"
      />
      <div className="relative">
        <Reveal>
          <p className="label">Thank You</p>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-6 font-display text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
            Your Request Is On Its Way
          </h1>
        </Reveal>
        <Reveal delay={180}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-mist">
            A member of our team will contact you shortly to complete your
            registration. Check your inbox for the next step.
          </p>
        </Reveal>
        <Reveal delay={260}>
          <Link href="/" className="btn btn-volt mt-10">
            Back To Home <span className="arr" aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
