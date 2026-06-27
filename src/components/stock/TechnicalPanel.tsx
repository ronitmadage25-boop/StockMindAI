"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { TechnicalIndicators } from "@/types";
import { cn } from "@/utils";

interface TechnicalPanelProps {
  indicators: TechnicalIndicators;
  price: number;
}

function SignalBadge({ signal }: { signal: "bullish" | "bearish" | "neutral" }) {
  const config = {
    bullish: { label: "Bullish", icon: TrendingUp, className: "badge-bullish" },
    bearish: { label: "Bearish", icon: TrendingDown, className: "badge-bearish" },
    neutral: { label: "Neutral", icon: Minus, className: "badge-neutral" },
  };
  const c = config[signal];
  const Icon = c.icon;
  return (
    <span className={c.className}>
      <Icon size={10} />
      {c.label}
    </span>
  );
}

interface IndicatorRowProps {
  label: string;
  value: string;
  signal: "bullish" | "bearish" | "neutral";
  description?: string;
}

function IndicatorRow({ label, value, signal, description }: IndicatorRowProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/[0.05] last:border-0">
      <div>
        <div className="text-sm font-medium text-white">{label}</div>
        {description && <div className="text-xs text-white/30 mt-0.5">{description}</div>}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-mono font-semibold text-white/80">{value}</span>
        <SignalBadge signal={signal} />
      </div>
    </div>
  );
}

export default function TechnicalPanel({ indicators, price }: TechnicalPanelProps) {
  const rsiSignal = indicators.rsi < 30 ? "bullish" : indicators.rsi > 70 ? "bearish" : "neutral";
  const macdSignal = indicators.macd.value > indicators.macd.signal ? "bullish" : "bearish";
  const ema50Signal = price > indicators.ema50 ? "bullish" : "bearish";
  const ema200Signal = price > indicators.ema200 ? "bullish" : "bearish";
  const stochSignal = indicators.stochRsi.k > indicators.stochRsi.d && indicators.stochRsi.k < 80 ? "bullish" : indicators.stochRsi.k < 20 ? "bullish" : "bearish";
  const adxSignal = indicators.adx > 25 ? "bullish" : "neutral";
  const cciSignal = indicators.cci > 100 ? "bearish" : indicators.cci < -100 ? "bullish" : "neutral";
  const bbSignal = price > indicators.bollingerBands.upper ? "bearish" : price < indicators.bollingerBands.lower ? "bullish" : "neutral";
  const vwapSignal = price > indicators.vwap ? "bullish" : "bearish";

  const rows = [
    { label: "RSI (14)", value: indicators.rsi.toFixed(1), signal: rsiSignal, description: "Relative Strength Index" },
    { label: "MACD", value: `${indicators.macd.value.toFixed(3)} / ${indicators.macd.signal.toFixed(3)}`, signal: macdSignal, description: "12,26,9" },
    { label: "EMA 50", value: `$${indicators.ema50.toFixed(2)}`, signal: ema50Signal, description: "50-period EMA" },
    { label: "EMA 200", value: `$${indicators.ema200.toFixed(2)}`, signal: ema200Signal, description: "200-period EMA" },
    { label: "Bollinger Bands", value: `${indicators.bollingerBands.upper.toFixed(2)} / ${indicators.bollingerBands.lower.toFixed(2)}`, signal: bbSignal, description: "20 period, 2σ" },
    { label: "VWAP", value: `$${indicators.vwap.toFixed(2)}`, signal: vwapSignal, description: "Volume Weighted Avg Price" },
    { label: "Stoch RSI", value: `K:${indicators.stochRsi.k.toFixed(1)} D:${indicators.stochRsi.d.toFixed(1)}`, signal: stochSignal, description: "Stochastic RSI" },
    { label: "ADX", value: indicators.adx.toFixed(1), signal: adxSignal, description: "Average Directional Index" },
    { label: "CCI (20)", value: indicators.cci.toFixed(1), signal: cciSignal, description: "Commodity Channel Index" },
    { label: "ATR (14)", value: `$${indicators.atr.toFixed(2)}`, signal: "neutral" as const, description: "Average True Range" },
  ] as const;

  const bullCount = rows.filter((r) => r.signal === "bullish").length;
  const bearCount = rows.filter((r) => r.signal === "bearish").length;
  const neuCount = rows.filter((r) => r.signal === "neutral").length;

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest">
          Technical Indicators
        </h3>
        <div className="flex gap-2">
          <span className="badge-bullish">{bullCount} Bull</span>
          <span className="badge-bearish">{bearCount} Bear</span>
          <span className="badge-neutral">{neuCount} Neutral</span>
        </div>
      </div>

      {/* Summary bar */}
      <div className="flex rounded-full overflow-hidden h-1.5 mb-5">
        <div
          className="bg-bullish transition-all duration-700"
          style={{ width: `${(bullCount / rows.length) * 100}%` }}
        />
        <div
          className="bg-neutral transition-all duration-700"
          style={{ width: `${(neuCount / rows.length) * 100}%` }}
        />
        <div
          className="bg-bearish transition-all duration-700"
          style={{ width: `${(bearCount / rows.length) * 100}%` }}
        />
      </div>

      <div>
        {rows.map((row) => (
          <IndicatorRow key={row.label} {...row} />
        ))}
      </div>
    </div>
  );
}
