import Reveal from "@/components/Reveal";

type Props = {
  label: string;
  title: React.ReactNode;
  sub: string;
};

export default function PageHero({ label, title, sub }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 pb-20 pt-44 md:pb-24 md:pt-52">
      <div
        className="absolute -top-32 right-[-120px] h-[380px] w-[380px] rounded-full bg-volt/8 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="label">{label}</p>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-7 max-w-4xl font-display text-[1.85rem] font-semibold leading-[1.04] tracking-tight sm:text-[clamp(2.4rem,5.6vw,4.6rem)]">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={180}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist">
            {sub}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
