import Link from "next/link";
import Reveal from "@/components/Reveal";

type Props = {
  id?: string;
  label?: string;
  title: string;
  sub: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export default function CTASection({
  id,
  label = "Get Started",
  title,
  sub,
  primary,
  secondary,
}: Props) {
  const isExternal = (href: string) => /^https?:\/\//i.test(href);
  return (
    <section
      id={id}
      className="relative overflow-hidden border-t border-white/5 py-32 md:py-40"
    >
      <div
        className="absolute left-1/2 top-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/10 blur-[150px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <p className="label">{label}</p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-8 font-display text-2xl font-semibold leading-[1.1] tracking-tight sm:text-3xl md:text-5xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={180}>
          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-mist">
            {sub}
          </p>
        </Reveal>
        <Reveal delay={260}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {isExternal(primary.href) ? (
              <a
                href={primary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-volt"
              >
                {primary.label} <span className="arr" aria-hidden="true">→</span>
              </a>
            ) : (
              <Link href={primary.href} className="btn btn-volt">
                {primary.label} <span className="arr" aria-hidden="true">→</span>
              </Link>
            )}
            {secondary && (
              <Link href={secondary.href} className="btn btn-ghost">
                {secondary.label}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
