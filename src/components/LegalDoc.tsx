import Reveal from "@/components/Reveal";

type Section = { title: string; body: string[] };

export default function LegalDoc({ sections }: { sections: Section[] }) {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-28 lg:px-10">
      {sections.map((s, i) => (
        <Reveal key={s.title} delay={i * 40}>
          <section className="border-t border-white/8 py-12 first:border-t-0">
            <h2 className="font-display text-2xl font-medium">{s.title}</h2>
            {s.body.map((p, j) => (
              <p key={j} className="mt-6 leading-relaxed text-mist">
                {p}
              </p>
            ))}
          </section>
        </Reveal>
      ))}
    </div>
  );
}
