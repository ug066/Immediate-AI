const CANDLES = [
  { o: 130, c: 150, h: 112, l: 158 },
  { o: 150, c: 138, h: 128, l: 162 },
  { o: 138, c: 118, h: 108, l: 148 },
  { o: 118, c: 96, h: 86, l: 126 },
  { o: 96, c: 112, h: 78, l: 120 },
  { o: 112, c: 90, h: 80, l: 124 },
  { o: 90, c: 72, h: 62, l: 98 },
  { o: 72, c: 84, h: 58, l: 92 },
  { o: 84, c: 64, h: 54, l: 94 },
  { o: 64, c: 52, h: 44, l: 74 },
  { o: 52, c: 40, h: 34, l: 62 },
  { o: 40, c: 30, h: 22, l: 48 },
];

const SIGNALS = [
  { tag: "IDEA", color: "text-volt", market: "BTC USD", text: "Momentum turning positive" },
  { tag: "WATCH", color: "text-iris", market: "EUR USD", text: "Near weekly support" },
  { tag: "RISK", color: "text-coral", market: "BTC USD", text: "Stop 2.1% below entry" },
  { tag: "INFO", color: "text-mist", market: "ETH USD", text: "Volume spike, no direction" },
];

const STATS = [
  { label: "Balance", value: "100,000.00", color: "text-paper" },
  { label: "P And L", value: "+2,340.80", color: "text-volt" },
  { label: "Exposure", value: "12.5%", color: "text-paper" },
  { label: "Win Rate", value: "61.2%", color: "text-paper" },
];

export default function DashboardMock() {
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div
        className="absolute -top-10 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-volt/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e13] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]">
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-white/8 px-4 py-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-coral/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-volt/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-iris/50" />
          </span>
          <span className="mx-auto flex items-center gap-2 rounded-full bg-white/5 px-4 py-1 text-xs text-mist">
            <span className="h-1.5 w-1.5 rounded-full bg-volt" />
            app.immediateai.com/dashboard
          </span>
          <span className="w-12" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[52px_1fr_250px]">
          {/* Sidebar */}
          <div className="hidden flex-col items-center gap-6 border-r border-white/8 py-5 md:flex">
            <svg width="20" height="20" viewBox="0 0 64 64" aria-hidden="true">
              <path d="M36 10 L14 38 H29 L26 54 L50 25 H34 Z" fill="#FFB806" />
            </svg>
            <span className="flex flex-col items-center gap-1.5 text-mist" aria-hidden="true">
              <span className="h-4 w-4 rounded-sm border border-volt/60 bg-volt/15" />
              <span className="text-[8px] font-semibold uppercase tracking-widest text-volt">Dash</span>
            </span>
            <span className="text-[10px] text-mist/50" aria-hidden="true">▤</span>
            <span className="text-[10px] text-mist/50" aria-hidden="true">◔</span>
            <span className="text-[10px] text-mist/50" aria-hidden="true">⚡</span>
            <span className="text-[10px] text-mist/50" aria-hidden="true">◎</span>
            <span className="text-[10px] text-mist/50" aria-hidden="true">⚙</span>
          </div>

          {/* Main area */}
          <div className="p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-lg font-medium text-paper md:text-xl">
                  BTC / USD
                </p>
                <p className="mt-0.5 text-xs text-mist">
                  <span className="text-sm font-semibold text-paper tabular-nums">
                    97,482.30
                  </span>{" "}
                  <span className="font-semibold text-volt tabular-nums">
                    +2.4%
                  </span>
                </p>
              </div>
              <div className="flex gap-2 text-[11px] font-semibold">
                {["1H", "4H", "1D", "1W"].map((t, i) => (
                  <span
                    key={t}
                    className={`rounded-full px-3 py-1 ${
                      i === 2
                        ? "bg-volt/15 text-volt"
                        : "text-mist/70"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <svg
              viewBox="0 0 600 220"
              className="mt-4 w-full"
              role="img"
              aria-label="Dashboard candlestick chart preview"
            >
              <defs>
                <linearGradient id="dm-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#FFD97A" />
                  <stop offset="1" stopColor="#FFB806" />
                </linearGradient>
              </defs>
              {[40, 90, 140, 190].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="600"
                  y2={y}
                  stroke="rgba(255,255,255,0.05)"
                  strokeDasharray="4 8"
                />
              ))}
              {CANDLES.map((c, i) => {
                const x = 16 + i * 52;
                const up = c.c > c.o;
                const color = up ? "#FFB806" : "#FF6B5E";
                const top = Math.min(c.o, c.c);
                const height = Math.max(Math.abs(c.c - c.o), 3);
                return (
                  <g key={i}>
                    <line
                      x1={x + 10}
                      y1={c.h}
                      x2={x + 10}
                      y2={c.l}
                      stroke={color}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                    <rect
                      x={x}
                      y={top}
                      width="20"
                      height={height}
                      rx="2"
                      fill={color}
                      opacity="0.9"
                    />
                  </g>
                );
              })}
              <path
                d="M 16 140 C 120 132, 220 110, 320 96 S 500 60, 584 38"
                fill="none"
                stroke="url(#dm-line)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-4 grid grid-cols-2 divide-x divide-white/8 border-t border-white/8 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="px-4 py-3 first:pl-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mist/70">
                    {s.label}
                  </p>
                  <p
                    className={`mt-1 text-sm font-medium tabular-nums ${s.color}`}
                  >
                    {s.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Signals panel */}
          <div className="hidden border-l border-white/8 p-5 md:block">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-mist">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-volt" />
              AI Signals
            </p>
            <div className="mt-3">
              {SIGNALS.map((s) => (
                <div
                  key={s.market + s.text}
                  className="border-b border-white/8 py-3 last:border-b-0"
                >
                  <p className="flex items-center gap-2">
                    <span
                      className={`text-[9px] font-semibold tracking-[0.16em] ${s.color}`}
                    >
                      {s.tag}
                    </span>
                    <span className="text-[11px] font-semibold text-paper/90">
                      {s.market}
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-mist">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 border-l-2 border-volt pl-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-volt">
                AI Analysis
              </p>
              <p className="mt-1.5 font-serif text-[12px] leading-relaxed text-paper/85">
                Momentum improving on the 1H. Watch the 97,600 level.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
