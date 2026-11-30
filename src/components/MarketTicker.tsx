const ITEMS = [
  { m: "BTC USD", p: "97,482.30", c: "+2.4%", up: true },
  { m: "ETH USD", p: "3,412.80", c: "+1.8%", up: true },
  { m: "EUR USD", p: "1.0842", c: "+0.2%", up: true },
  { m: "GBP USD", p: "1.2708", c: "-0.1%", up: false },
  { m: "USD JPY", p: "152.44", c: "-0.3%", up: false },
  { m: "GOLD", p: "2,745.60", c: "+0.6%", up: true },
  { m: "S&P 500", p: "6,218.75", c: "+0.4%", up: true },
  { m: "NASDAQ 100", p: "21,904.10", c: "+0.7%", up: true },
];

export default function MarketTicker() {
  return (
    <div
      className="marquee border-y border-white/5 py-4"
      role="marquee"
      aria-label="Sample market ticker for demonstration"
    >
      <p className="sr-only">
        Sample market ticker shown for demonstration. Figures are not live
        quotes.
      </p>
      <div className="marquee-track">
        {[0, 1].map((n) => (
          <ul
            key={n}
            aria-hidden={n === 1}
            className="flex shrink-0 items-center gap-12 pr-12"
          >
            {ITEMS.map((t) => (
              <li
                key={t.m}
                className="flex items-center gap-3 whitespace-nowrap"
              >
                <span className="font-display text-sm font-medium text-paper/80">
                  {t.m}
                </span>
                <span className="text-sm text-mist tabular-nums">{t.p}</span>
                <span
                  className={`text-sm font-medium tabular-nums ${
                    t.up ? "text-volt" : "text-coral"
                  }`}
                >
                  {t.c}
                </span>
                <span className="ml-6 h-1 w-1 rounded-full bg-white/20" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
