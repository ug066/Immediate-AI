import Link from "next/link";

export type LongFormBlock = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type RelatedLink = { label: string; href: string };

type Props = {
  label: string;
  title: string;
  intro?: string;
  blocks: LongFormBlock[];
  related?: RelatedLink[];
  className?: string;
};

/**
 * Long-form, crawlable article section. Rendered on the server without
 * scroll animations so the full text is in the initial HTML.
 */
export default function LongForm({
  label,
  title,
  intro,
  blocks,
  related,
  className = "",
}: Props) {
  return (
    <section className={`border-t border-white/5 ${className}`}>
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <p className="label">{label}</p>
        <h2 className="mt-6 max-w-3xl font-display text-2xl font-medium leading-tight sm:text-3xl md:text-4xl">
          {title}
        </h2>
        {intro ? (
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-mist">
            {intro}
          </p>
        ) : null}

        <div className="mt-14 max-w-3xl space-y-14">
          {blocks.map((b) => (
            <article key={b.heading}>
              <h3 className="font-display text-2xl font-medium leading-snug">
                {b.heading}
              </h3>
              {b.paragraphs.map((p, i) => (
                <p key={i} className="mt-5 leading-relaxed text-mist">
                  {p}
                </p>
              ))}
              {b.bullets && b.bullets.length > 0 ? (
                <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-mist marker:text-volt">
                  {b.bullets.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        {related && related.length > 0 ? (
          <div className="mt-16 max-w-3xl border-t border-white/8 pt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-mist">
              Keep Reading
            </p>
            <ul className="mt-6 space-y-4">
              {related.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="font-display text-lg font-semibold text-paper transition-colors hover:text-volt"
                  >
                    {r.label} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
