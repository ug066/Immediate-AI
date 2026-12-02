"use client";

import { useEffect, useState } from "react";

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

  useEffect(() => {
    let cancelled = false;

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
        if (cancelled || results.some((r) => r.closes.length === 0)) return;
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
      } catch {
        /* keep previous data */
      }
    };

    load();
    const id = setInterval(load, 30000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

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
            {rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-10 text-center text-sm text-[#8a8880]">
                  Loading live market data...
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
