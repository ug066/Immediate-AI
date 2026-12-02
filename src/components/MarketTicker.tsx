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

type Item = { m: string; p: string; c: string; up: boolean };

function formatPrice(v: string) {
  const n = Number(v);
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

export default function MarketTicker() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch(
          `https://api.binance.com/api/v3/ticker/24hr?symbols=${encodeURIComponent(
            JSON.stringify(SYMBOLS)
          )}`
        );
        if (!res.ok) throw new Error("binance failed");
        const data = await res.json();
        if (!Array.isArray(data) || cancelled) return;
        setItems(
          data.map((d: { symbol: string; lastPrice: string; priceChangePercent: string }) => {
            const change = Number(d.priceChangePercent);
            return {
              m: NAMES[d.symbol] || d.symbol,
              p: formatPrice(d.lastPrice),
              c: `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`,
              up: change >= 0,
            };
          })
        );
      } catch {
        try {
          const ids = SYMBOLS.map((s) => COINGECKO_MAP[s]).join(",");
          const res = await fetch(
            `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`
          );
          if (!res.ok) throw new Error("coingecko failed");
          const data = await res.json();
          if (cancelled) return;
          setItems(
            SYMBOLS.map((s) => {
              const id = COINGECKO_MAP[s];
              const d = data[id];
              const change = Number(d?.usd_24h_change ?? 0);
              return {
                m: NAMES[s],
                p: formatPrice(String(d?.usd ?? 0)),
                c: `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`,
                up: change >= 0,
              };
            })
          );
        } catch {
          /* keep previous data */
        }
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
    <div
      className="relative overflow-hidden border-y border-[#ffffff]/10 bg-[#0c0e12] py-4"
      aria-label="Live market prices"
    >
      <p className="sr-only">
        Live market prices provided by public exchange APIs. Figures update
        every 30 seconds.
      </p>

      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center bg-gradient-to-r from-[#0c0e12] via-[#0c0e12]/85 to-transparent pl-4 pr-12 md:pl-10">
        <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#ffb806]">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#ffb806]" />
          Live
        </span>
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0c0e12] to-transparent"
        aria-hidden="true"
      />

      {items.length === 0 ? (
        <div className="pl-28 text-sm text-[#8a8880] md:pl-36">
          Connecting to live market data...
        </div>
      ) : (
        <div className="marquee">
          <div className="marquee-track pl-28 md:pl-36">
            {[0, 1].map((n) => (
              <ul
                key={n}
                aria-hidden={n === 1}
                className="flex shrink-0 items-center gap-10 pr-10"
              >
                {items.map((t) => (
                  <li
                    key={t.m}
                    className="flex items-center gap-3 whitespace-nowrap"
                  >
                    <span className="font-display text-sm font-medium text-[#e8e6df]">
                      {t.m}
                    </span>
                    <span className="text-sm text-[#b9b7ae] tabular-nums">
                      {t.p}
                    </span>
                    <span
                      className={`text-sm font-medium tabular-nums ${
                        t.up ? "text-[#ffb806]" : "text-[#ff6b5e]"
                      }`}
                    >
                      {t.c}
                    </span>
                    <span className="ml-6 h-1 w-1 rounded-full bg-[#ffffff]/20" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
