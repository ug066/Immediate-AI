"use client";

import { useEffect, useRef, useState } from "react";

const SYMBOLS = [
  "BTCUSDT",
  "ETHUSDT",
  "SOLUSDT",
  "XRPUSDT",
  "BNBUSDT",
  "DOGEUSDT",
  "ADAUSDT",
  "LTCUSDT",
];

const NAMES: Record<string, string> = {
  BTCUSDT: "BTC USD",
  ETHUSDT: "ETH USD",
  SOLUSDT: "SOL USD",
  XRPUSDT: "XRP USD",
  BNBUSDT: "BNB USD",
  DOGEUSDT: "DOGE USD",
  ADAUSDT: "ADA USD",
  LTCUSDT: "LTC USD",
};

const COINGECKO_MAP: Record<string, string> = {
  BTCUSDT: "bitcoin",
  ETHUSDT: "ethereum",
  SOLUSDT: "solana",
  XRPUSDT: "ripple",
  BNBUSDT: "binancecoin",
  DOGEUSDT: "dogecoin",
  ADAUSDT: "cardano",
  LTCUSDT: "litecoin",
};

type Row = {
  name: string;
  price: string;
  change: string;
  up: boolean;
  spark: number[];
};

function formatPrice(n: number) {
  if (isNaN(n)) return "0.00";
  if (n >= 1) {
    return n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  });
}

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
  const [rows, setRows] = useState<Row[]>([]);
  const [failed, setFailed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let intervalId: number | undefined;

    const loadFromCoinGecko = async () => {
      const ids = SYMBOLS.map((s) => COINGECKO_MAP[s]).join(",");
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&price_change_percentage=24h&sparkline=true`
      );
      if (!res.ok) throw new Error("coingecko failed");
      const data = await res.json();
      if (!Array.isArray(data) || cancelled) return null;
      const byId = new Map(data.map((d: { id: string }) => [d.id, d]));
      const fallbackRows: Row[] = [];
      SYMBOLS.forEach((s) => {
        const d: any = byId.get(COINGECKO_MAP[s]);
        if (!d) return;
        const price = Number(d.current_price) || 0;
        const change = Number(d.price_change_percentage_24h) || 0;
        const rawSpark = Array.isArray(d.sparkline_in_7d?.price)
          ? d.sparkline_in_7d.price.map(Number).filter((n: number) => !isNaN(n))
          : [];
        const spark = rawSpark.slice(-12);
        fallbackRows.push({
          name: NAMES[s] || s,
          price: formatPrice(price),
          change: `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`,
          up: change >= 0,
          spark: spark.length >= 2 ? spark : [price, price],
        });
      });
      return fallbackRows.length > 0 ? fallbackRows : null;
    };

    const load = async () => {
      try {
        const results = await Promise.all(
          SYMBOLS.map(async (s) => {
            const res = await fetch(
              `https://api.binance.com/api/v3/klines?symbol=${s}&interval=1h&limit=25`
            );
            const data = await res.json();
            const closes: number[] = Array.isArray(data)
              ? data.map((d: unknown[]) => Number(d[4]))
              : [];
            return { s, closes };
          })
        );
        if (cancelled) return;
        if (results.some((r) => r.closes.length === 0)) {
          throw new Error("binance data incomplete");
        }
        setRows(
          results.map(({ s, closes }) => {
            const last = closes[closes.length - 1];
            const first = closes[0];
            const change = first ? ((last - first) / first) * 100 : 0;
            return {
              name: NAMES[s] || s,
              price: formatPrice(last),
              change: `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`,
              up: change >= 0,
              spark: closes.slice(-12),
            };
          })
        );
        setFailed(false);
      } catch {
        try {
          const fallbackRows = await loadFromCoinGecko();
          if (cancelled || !fallbackRows) {
            if (!cancelled) setFailed(true);
            return;
          }
          setRows(fallbackRows);
          setFailed(false);
        } catch {
          if (!cancelled) setFailed(true);
        }
      }
    };

    // Start fetching when the table is close to the viewport, so its
    // requests do not compete with the first screen while it paints.
    let io: IntersectionObserver | undefined;
    const startPolling = () => {
      if (intervalId !== undefined || cancelled) return;
      load();
      intervalId = window.setInterval(load, 30000);
    };
    if (rootRef.current && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            startPolling();
            io?.disconnect();
          }
        },
        { rootMargin: "400px 0px" }
      );
      io.observe(rootRef.current);
    } else {
      startPolling();
    }
    return () => {
      cancelled = true;
      io?.disconnect();
      if (intervalId !== undefined) clearInterval(intervalId);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="rounded-2xl border border-[#ffffff]/10 bg-[#0c0e12] p-6 shadow-[0_24px_70px_-30px_rgba(10,12,20,0.5)] md:p-10"
    >
      {/* Mobile: stacked rows so nothing is cut off or needs sideways scrolling */}
      {rows.length === 0 ? (
        <p className="py-10 text-center text-sm text-[#8a8880] md:hidden">
          {failed
            ? "Live market data is unavailable right now. Please try again shortly."
            : "Loading live market data..."}
        </p>
      ) : (
        <ul className="md:hidden">
          {rows.map((m) => (
            <li
              key={m.name}
              className="flex items-center justify-between gap-4 border-b border-[#ffffff]/10 py-4 last:border-b-0"
            >
              <div className="min-w-0">
                <span className="flex items-center gap-3 font-display text-base font-medium text-[#e8e6df]">
                  <span
                    className={`pulse-dot h-1.5 w-1.5 shrink-0 rounded-full ${
                      m.up ? "bg-[#ffb806]" : "bg-[#ff6b5e]"
                    }`}
                  />
                  {m.name}
                </span>
                <p className="mt-1 pl-[18px] text-sm text-[#f1efe7] tabular-nums">
                  {m.price}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <span
                  className={`text-sm font-medium tabular-nums ${
                    m.up ? "text-[#ffb806]" : "text-[#ff6b5e]"
                  }`}
                >
                  {m.change}
                </span>
                <Sparkline points={m.spark} up={m.up} />
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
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
            {rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-10 text-center text-sm text-[#8a8880]">
                  {failed
                    ? "Live market data is unavailable right now. Please try again shortly."
                    : "Loading live market data..."}
                </td>
              </tr>
            ) : (
              rows.map((m) => (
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
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-[#8a8880]">
        Live prices from public exchange data. Updates every 30 seconds.
      </p>
    </div>
  );
}
