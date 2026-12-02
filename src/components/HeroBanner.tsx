import Link from "next/link";

const CANDLES = [
  { o: 210, c: 240, h: 190, l: 252 },
  { o: 240, c: 222, h: 210, l: 258 },
  { o: 222, c: 196, h: 180, l: 236 },
  { o: 196, c: 164, h: 146, l: 208 },
  { o: 164, c: 186, h: 138, l: 196 },
  { o: 186, c: 148, h: 132, l: 200 },
  { o: 148, c: 122, h: 104, l: 160 },
  { o: 122, c: 142, h: 100, l: 150 },
  { o: 142, c: 108, h: 92, l: 156 },
  { o: 108, c: 88, h: 74, l: 122 },
  { o: 88, c: 66, h: 56, l: 100 },
  { o: 66, c: 52, h: 42, l: 80 },
];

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
      <div className="relative h-[340px] overflow-hidden rounded-2xl border border-black/10 bg-[#ffffff] px-[30px] py-[50px] shadow-[0_24px_70px_-30px_rgba(20,21,26,0.18)] md:h-[380px]">
        {/* grid texture */}
        <div
          className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(16,17,19,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(16,17,19,0.035)_1px,transparent_1px)] [background-size:56px_56px]"
          aria-hidden="true"
        />

        {/* flat candlestick chart with trend line, no glow */}
        <svg
          viewBox="0 0 600 340"
          preserveAspectRatio="xMidYMid meet"
          className="absolute right-0 top-0 h-full w-auto max-w-[56%]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hb-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#14151a" />
              <stop offset="1" stopColor="#a8760a" />
            </linearGradient>
          </defs>
          {[80, 150, 220, 290].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="600"
              y2={y}
              stroke="rgba(20,21,26,0.06)"
              strokeDasharray="4 10"
            />
          ))}
          {CANDLES.map((c, i) => {
            const x = 24 + i * 48;
            const up = c.c > c.o;
            const color = up ? "#a8760a" : "#14151a";
            const top = Math.min(c.o, c.c);
            const height = Math.max(Math.abs(c.c - c.o), 4);
            return (
              <g key={i}>
                <line
                  x1={x + 9}
                  y1={c.h}
                  x2={x + 9}
                  y2={c.l}
                  stroke={color}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <rect
                  x={x}
                  y={top}
                  width="18"
                  height={height}
                  rx="2"
                  fill={color}
                />
              </g>
            );
          })}
          {/* rising trend line with arrow */}
          <path
            d="M 24 250 C 140 240, 240 190, 350 170 S 500 110, 580 88"
            fill="none"
            stroke="url(#hb-line)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M 572 82 L 590 78 L 584 95 Z" fill="#14151a" />
          {/* marker dots */}
          <circle cx="350" cy="170" r="4" fill="#14151a" />
          <circle cx="580" cy="88" r="4" fill="#a8760a" />
        </svg>

        {/* banner text */}
        <div className="relative flex h-full flex-col justify-center">
          <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.3em] text-[#a8760a]">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#a8760a]" />
            Immediate AI · AI Trading
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#14151a] md:text-5xl">
            Trade With A Plan.
            <br />
            <span className="text-[#a8760a]">Not A Guess.</span>
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5c5d57] md:text-base">
            AI market reads, chart analysis and risk checks. All in one place.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/ai-trading-platform"
              className="btn btn-volt btn-sm"
            >
              Start Trading Now{" "}
              <span className="arr" aria-hidden="true">→</span>
            </Link>
            <span className="text-xs text-[#5c5d57]">
              Free paper trading included
            </span>
          </div>
        </div>

        {/* floating market chips */}
        <div className="absolute right-6 top-6 hidden items-center gap-2.5 rounded-full border border-black/10 bg-[#14151a] px-3.5 py-1.5 md:flex">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#ffb806]" />
          <span className="text-xs font-semibold text-[#ffffff]">BTC USD</span>
          <span className="text-xs font-semibold text-[#ffb806] tabular-nums">
            +2.4%
          </span>
        </div>
        <div className="absolute right-52 top-16 hidden items-center gap-2.5 rounded-full border border-black/10 bg-[#14151a] px-3.5 py-1.5 lg:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b5e]" />
          <span className="text-xs font-semibold text-[#ffffff]">EUR USD</span>
          <span className="text-xs font-semibold text-[#ff6b5e] tabular-nums">
            -0.1%
          </span>
        </div>

        {/* bottom ticker strip */}
        <div className="absolute inset-x-0 bottom-0 border-t border-black/10 bg-[#14151a] px-6 py-2.5 md:px-10">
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
