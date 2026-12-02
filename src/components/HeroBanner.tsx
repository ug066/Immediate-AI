import Link from "next/link";

const SPHERE_DOTS = Array.from({ length: 18 }, (_, i) => {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / 18);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  const x = 260 + 130 * Math.sin(phi) * Math.cos(theta);
  const y = 190 + 130 * Math.sin(phi) * Math.sin(theta) * 0.62;
  return [x, y] as const;
});

const ARCS: Array<readonly [number, number, number, number]> = [
  [330, 148, 396, 216],
  [300, 224, 372, 258],
  [366, 172, 322, 96],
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

      <div className="relative h-[340px] overflow-hidden rounded-2xl border border-[#ffffff]/10 bg-gradient-to-br from-[#151b2e] via-[#0e1220] to-[#0a0c15] px-[30px] py-[50px] shadow-[0_40px_100px_-30px_rgba(10,12,20,0.55)] md:h-[380px]">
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

        {/* glowing globe with trading connections */}
        <svg
          viewBox="0 0 520 380"
          preserveAspectRatio="xMidYMid meet"
          className="absolute right-0 top-0 h-full w-auto max-w-[56%]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="hb-globe" cx="38%" cy="32%" r="75%">
              <stop offset="0" stopColor="#202a47" />
              <stop offset="55%" stopColor="#131a2e" />
              <stop offset="100%" stopColor="#0d1120" />
            </radialGradient>
            <radialGradient id="hb-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#ffb806" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#ffb806" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* halo glow */}
          <circle cx="260" cy="190" r="185" fill="url(#hb-halo)" />

          {/* orbit ring */}
          <ellipse
            cx="260"
            cy="190"
            rx="176"
            ry="64"
            transform="rotate(-16 260 190)"
            fill="none"
            stroke="#ffb806"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="2 9"
          />
          {/* satellite on the orbit */}
          <circle cx="431" cy="128" r="3" fill="#ffb806" />
          <circle cx="431" cy="128" r="7" fill="#ffb806" opacity="0.25" />

          {/* sphere */}
          <circle
            cx="260"
            cy="190"
            r="130"
            fill="url(#hb-globe)"
            stroke="#ffb806"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          {/* latitude lines */}
          {[104, 134, 164, 194, 224, 254, 280].map((cy) => {
            const dy = cy - 190;
            const rx = Math.sqrt(Math.max(130 * 130 - dy * dy, 0));
            const ry = rx * 0.3;
            return (
              <ellipse
                key={cy}
                cx="260"
                cy={cy}
                rx={rx}
                ry={ry}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="0.7"
              />
            );
          })}

          {/* longitude lines */}
          {[200, 230, 260, 290, 320].map((cx) => {
            const dx = cx - 260;
            const ry = Math.sqrt(Math.max(130 * 130 - dx * dx, 0));
            const rx = ry * 0.3;
            return (
              <ellipse
                key={cx}
                cx={cx}
                cy="190"
                rx={rx}
                ry={ry}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="0.7"
              />
            );
          })}

          {/* market dots on the sphere */}
          {SPHERE_DOTS.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="2.2"
              fill={x > 300 ? "#ffb806" : "#ffffff"}
              opacity={x > 260 ? 0.8 : 0.25}
            />
          ))}

          {/* connection arcs */}
          {ARCS.map(([x1, y1, x2, y2], i) => {
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2 - 42;
            return (
              <g key={i}>
                <path
                  d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
                  fill="none"
                  stroke={i === 1 ? "#d97706" : "#ffb806"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.75"
                />
                <circle cx={x1} cy={y1} r="3" fill="#ffb806" />
                <circle cx={x2} cy={y2} r="3" fill="#ffb806" />
              </g>
            );
          })}

          {/* top light highlight */}
          <ellipse
            cx="232"
            cy="128"
            rx="72"
            ry="40"
            transform="rotate(-22 232 128)"
            fill="#ffffff"
            opacity="0.05"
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
