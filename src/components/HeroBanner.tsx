import Link from "next/link";

const TICKER = [
  { m: "BTC USD", p: "97,482.30", c: "+2.4%", up: true },
  { m: "ETH USD", p: "3,412.80", c: "+1.8%", up: true },
  { m: "EUR USD", p: "1.0842", c: "+0.2%", up: true },
  { m: "GBP USD", p: "1.2708", c: "-0.1%", up: false },
  { m: "GOLD", p: "2,745.60", c: "+0.6%", up: true },
  { m: "NASDAQ 100", p: "21,904.10", c: "+0.7%", up: true },
];

export default function HeroBanner() {
  return (
    <div className="relative mx-auto my-[30px] w-full max-w-7xl">
      <div className="relative h-[340px] overflow-hidden rounded-2xl border border-[#ffffff]/10 bg-gradient-to-br from-[#151b2e] via-[#0e1220] to-[#0a0c15] px-[30px] py-[50px] shadow-[0_40px_100px_-30px_rgba(10,12,20,0.55)] md:h-[400px]">
        {/* grid texture */}
        <div
          className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:56px_56px]"
          aria-hidden="true"
        />
        {/* soft gold glow behind text */}
        <div
          className="absolute -left-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#ffb806]/10 blur-[100px]"
          aria-hidden="true"
        />

        {/* photo on the right with soft fade into the dark bg */}
        <div className="absolute right-0 top-0 h-full w-[52%] md:w-[46%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/banner-img.jpg"
            alt="Immediate AI trading visual"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0e1220] via-[#0e1220]/35 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* banner text */}
        <div className="relative flex h-full flex-col justify-center">
          <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.3em] text-[#ffb806]">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#ffb806]" />
            Immediate AI · AI Trading
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#ffffff] md:text-5xl">
            Trade With A Plan.
            <br />
            <span className="text-[#ffb806]">Not A Guess.</span>
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#b9b7ae] md:text-base">
            AI market reads, chart analysis and risk checks. All in one place.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link href="/ai-trading-platform" className="btn btn-volt btn-sm">
              Start Trading Now{" "}
              <span className="arr" aria-hidden="true">→</span>
            </Link>
            <span className="text-xs text-[#8a8880]">
              Free paper trading included
            </span>
          </div>
        </div>

        {/* floating market chip */}
        <div className="absolute right-8 top-6 hidden items-center gap-2.5 rounded-full border border-[#ffffff]/15 bg-[#14151a]/80 px-3.5 py-1.5 backdrop-blur-sm md:flex">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#ffb806]" />
          <span className="text-xs font-semibold text-[#ffffff]">BTC USD</span>
          <span className="text-xs font-semibold text-[#ffb806] tabular-nums">
            +2.4%
          </span>
        </div>

        {/* bottom ticker strip */}
        <div className="absolute inset-x-0 bottom-0 border-t border-[#ffffff]/10 bg-[#0a0c15]/85 px-6 py-2.5 backdrop-blur-sm md:px-10">
          <div className="flex items-center gap-7 overflow-hidden whitespace-nowrap text-[11px]">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-[0.2em] text-[#8a8880]">
              <span className="pulse-dot h-1 w-1 rounded-full bg-[#ffb806]" />
              Markets
            </span>
            {TICKER.map((t) => (
              <span key={t.m} className="flex items-center gap-2">
                <span className="font-semibold text-[#c9c7bf]">{t.m}</span>
                <span className="text-[#8a8880] tabular-nums">{t.p}</span>
                <span
                  className={`font-semibold tabular-nums ${
                    t.up ? "text-[#ffb806]" : "text-[#ff6b5e]"
                  }`}
                >
                  {t.c}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
