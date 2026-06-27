"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { MOCK_STOCKS } from "@/services/mockData";
import { cn } from "@/utils";

export default function TickerTape() {
  const items = [...MOCK_STOCKS, ...MOCK_STOCKS]; // duplicate for seamless loop

  return (
    <div className="ticker-wrapper border-y border-white/[0.05] py-2.5 bg-black/20">
      <div className="ticker-content gap-8">
        {items.map((stock, i) => (
          <span key={`${stock.symbol}-${i}`} className="inline-flex items-center gap-2 mx-6">
            <span className="text-xs font-bold text-white/70">{stock.symbol}</span>
            <span className="text-xs font-mono text-white">
              {stock.currency === "INR" ? "₹" : "$"}{stock.price.toFixed(2)}
            </span>
            <span
              className={cn(
                "text-[11px] font-semibold flex items-center gap-0.5",
                stock.changePercent >= 0 ? "text-bullish" : "text-bearish"
              )}
            >
              {stock.changePercent >= 0 ? (
                <TrendingUp size={10} />
              ) : (
                <TrendingDown size={10} />
              )}
              {stock.changePercent >= 0 ? "+" : ""}
              {stock.changePercent.toFixed(2)}%
            </span>
            <span className="text-white/10 text-xs">|</span>
          </span>
        ))}
      </div>
    </div>
  );
}
