const ROWS = [
  {
    time: "09:41",
    market: "BTC USD",
    text: "Momentum turning positive on the 1 hour chart",
    tag: "Idea",
    color: "text-volt",
    dot: "bg-volt",
  },
  {
    time: "09:38",
    market: "EUR USD",
    text: "Approaching weekly support at 1.0480",
    tag: "Watch",
    color: "text-iris",
    dot: "bg-iris",
  },
  {
    time: "09:34",
    market: "ETH USD",
    text: "Volume spike with no clear direction yet",
    tag: "Info",
    color: "text-mist",
    dot: "bg-mist",
  },
  {
    time: "09:29",
    market: "BTC USD",
    text: "Your stop level sits 2.1 percent below entry",
    tag: "Risk",
    color: "text-coral",
    dot: "bg-coral",
  },
  {
    time: "09:25",
    market: "SILVER",
    text: "Paper trade closed. Up 0.8 percent on the test",
    tag: "Result",
    color: "text-paper",
    dot: "bg-paper",
  },
];

export default function SignalFeed() {
  return (
    <div className="relative">
      <div
        className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-volt/10 blur-[110px]"
        aria-hidden="true"
      />
      <div className="relative">
        <div className="flex items-center justify-between border-b border-white/8 pb-5">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-mist">
            <span className="pulse-dot h-2 w-2 rounded-full bg-volt" />
            Live Feed
          </p>
          <p className="text-xs text-mist/60">Sample view</p>
        </div>

        <ul>
          {ROWS.map((r) => (
            <li
              key={r.time}
              className="grid grid-cols-[auto_1fr_auto] items-baseline gap-x-3 gap-y-1 border-b border-white/8 py-5 md:grid-cols-[56px_84px_1fr_auto] md:gap-5"
            >
              <span className="order-1 text-sm text-mist/70 tabular-nums md:order-none">
                {r.time}
              </span>
              <span className="order-2 font-display text-sm font-semibold text-paper/90 md:order-none">
                {r.market}
              </span>
              <span className="order-4 col-span-3 leading-relaxed text-mist md:order-none md:col-span-1">
                {r.text}
              </span>
              <span
                className={`order-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] md:order-none ${r.color}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${r.dot}`} />
                {r.tag}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm leading-relaxed text-mist/70">
          Sample feed shown for demonstration. Signals are research tools,
          never financial advice.
        </p>
      </div>
    </div>
  );
}
