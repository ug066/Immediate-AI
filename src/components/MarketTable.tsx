const MARKETS = [
  {
    name: "BTC USD",
    price: "97,482.30",
    change: "+2.4%",
    up: true,
    spark: [20, 22, 21, 25, 27, 26, 30, 32],
  },
  {
    name: "ETH USD",
    price: "3,412.80",
    change: "+1.8%",
    up: true,
    spark: [30, 28, 29, 33, 31, 34, 36, 35],
  },
  {
    name: "EUR USD",
    price: "1.0842",
    change: "+0.2%",
    up: true,
    spark: [14, 15, 13, 16, 18, 17, 19, 21],
  },
  {
    name: "GBP USD",
    price: "1.2708",
    change: "-0.1%",
    up: false,
    spark: [22, 20, 21, 19, 18, 20, 17, 16],
  },
  {
    name: "USD JPY",
    price: "152.44",
    change: "-0.3%",
    up: false,
    spark: [25, 24, 26, 23, 22, 21, 23, 20],
  },
  {
    name: "GOLD",
    price: "2,745.60",
    change: "+0.6%",
    up: true,
    spark: [10, 12, 11, 14, 15, 14, 17, 19],
  },
  {
    name: "S&P 500",
    price: "6,218.75",
    change: "+0.4%",
    up: true,
    spark: [18, 17, 19, 20, 22, 21, 23, 25],
  },
  {
    name: "NASDAQ 100",
    price: "21,904.10",
    change: "+0.7%",
    up: true,
    spark: [15, 16, 18, 17, 20, 22, 21, 24],
  },
];

function Sparkline({ points, up }: { points: number[]; up: boolean }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const coords = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * 80;
      const y = 24 - ((p - min) / range) * 20;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg
      viewBox="0 0 80 24"
      className="h-6 w-20"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <polyline
        points={coords}
        fill="none"
        stroke={up ? "#ffb806" : "#ff6b5e"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MarketTable() {
  return (
    <div className="rounded-2xl border border-[#ffffff]/10 bg-[#0c0e12] p-6 shadow-[0_24px_70px_-30px_rgba(10,12,20,0.5)] md:p-10">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#ffffff]/10">
              <th className="py-4 pr-6 text-sm font-medium text-[#8a8880]">
                Market
              </th>
              <th className="py-4 pr-6 text-sm font-medium text-[#8a8880]">
                Last Price
              </th>
              <th className="py-4 pr-6 text-sm font-medium text-[#8a8880]">
                24h Change
              </th>
              <th className="py-4 text-sm font-medium text-[#8a8880]">Trend</th>
            </tr>
          </thead>
          <tbody>
            {MARKETS.map((m) => (
              <tr
                key={m.name}
                className="border-b border-[#ffffff]/10 transition-colors hover:bg-[#ffffff]/[0.03]"
              >
                <td className="py-4 pr-6">
                  <span className="flex items-center gap-3 font-display text-base font-medium text-[#e8e6df]">
                    <span
                      className={`pulse-dot h-1.5 w-1.5 rounded-full ${
                        m.up ? "bg-[#ffb806]" : "bg-[#ff6b5e]"
                      }`}
                    />
                    {m.name}
                  </span>
                </td>
                <td className="py-4 pr-6 text-base text-[#f1efe7] tabular-nums">
                  {m.price}
                </td>
                <td
                  className={`py-4 pr-6 text-base font-medium tabular-nums ${
                    m.up ? "text-[#ffb806]" : "text-[#ff6b5e]"
                  }`}
                >
                  {m.change}
                </td>
                <td className="py-4">
                  <Sparkline points={m.spark} up={m.up} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-[#8a8880]">
        Sample data shown for demonstration. Figures are for display only and
        are not live market quotes.
      </p>
    </div>
  );
}
