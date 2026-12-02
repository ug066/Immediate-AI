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
      <div
        className="absolute -top-10 left-1/2 h-64 w-[720px] -translate-x-1/2 rounded-full bg-[#a8760a]/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative h-[300px] overflow-hidden rounded-2xl border border-[#ffffff]/10 bg-gradient-to-br from-[#151b2e] via-[#0e1220] to-[#0a0c15] p-[30px] shadow-[0_40px_100px_-30px_rgba(10,12,20,0.55)] md:h-[340px]">
        {/* grid texture */}
        <div
          className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:56px_56px]"
          aria-hidden="true"
        />
        {/* glows */}
        <div
          className="absolute -left-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#ffb806]/10 blur-[100px]"
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-[-60px] h-64 w-64 rounded-full bg-[#7b8cff]/10 blur-[100px]"
          aria-hidden="true"
        />

        {/* candlestick chart on the right */}
        <svg
          viewBox="0 0 600 340"
          preserveAspectRatio="xMidYMid meet"
          className="absolute right-0 top-0 h-full w-auto max-w-[58%] opacity-95"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hb-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffb806" stopOpacity="0.10" />
              <stop offset="1" stopColor="#ffb806" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[60, 130, 200, 270].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="600"
              y2={y}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="4 10"
            />
          ))}
          <path
            d="M 10 260 L 590 340 L 590 340 L 10 340 Z"
            fill="url(#hb-area)"
          />
          {CANDLES.map((c, i) => {
            const x = 24 + i * 48;
            const up = c.c > c.o;
            const color = up ? "#ffb806" : "#ff6b5e";
            const top = Math.min(c.o, c.c);
            const height = Math.max(Math.abs(c.c - c.o), 4);
            return (
              <g key={i} opacity="0.9">
                <line
                  x1={x + 9}
                  y1={c.h}
                  x2={x + 9}
                  y2={c.l}
                  stroke={color}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.8"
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
          <path
            d="M 24 228 C 130 218, 220 190, 320 170 S 500 120, 585 96"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.5"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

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
            <Link
              href="/ai-trading-platform"
              className="btn btn-volt btn-sm"
            >
              Start Trading Now{" "}
              <span className="arr" aria-hidden="true">→</span>
            </Link>
            <span className="text-xs text-[#8a8880]">
              Free paper trading included
            </span>
          </div>
        </div>

        {/* floating market chips */}
        <div className="absolute right-6 top-6 hidden items-center gap-2.5 rounded-full border border-[#ffffff]/15 bg-[#ffffff]/5 px-3.5 py-1.5 backdrop-blur-sm md:flex">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#ffb806]" />
          <span className="text-xs font-semibold text-[#ffffff]">BTC USD</span>
          <span className="text-xs font-semibold text-[#ffb806] tabular-nums">
            +2.4%
          </span>
        </div>
        <div className="absolute right-52 top-16 hidden items-center gap-2.5 rounded-full border border-[#ffffff]/15 bg-[#ffffff]/5 px-3.5 py-1.5 backdrop-blur-sm lg:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b5e]" />
          <span className="text-xs font-semibold text-[#ffffff]">EUR USD</span>
          <span className="text-xs font-semibold text-[#ff6b5e] tabular-nums">
            -0.1%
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
                <span className="font-semibold text-[#b9b7ae]">{t.m}</span>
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
