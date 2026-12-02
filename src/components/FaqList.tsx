import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { faqLd } from "@/lib/seo";

type Item = { q: string; a: string };

export default function FaqList({ items }: { items: Item[] }) {
  return (
    <div className="max-w-4xl">
      <JsonLd data={faqLd(items)} />
      {items.map((f, i) => (
        <Reveal key={f.q} delay={i * 60}>
          <details className="group border-t border-white/8">
            <summary className="flex items-center justify-between gap-6 py-6">
              <span className="font-display text-lg font-semibold md:text-xl">
                {f.q}
              </span>
              <span
                className="faq-plus shrink-0 text-2xl text-volt"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="max-w-3xl pb-8 leading-relaxed text-mist">{f.a}</p>
          </details>
        </Reveal>
      ))}
      <div className="border-b border-t border-white/8" />
    </div>
  );
}
