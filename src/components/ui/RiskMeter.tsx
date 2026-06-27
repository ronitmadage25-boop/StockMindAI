"use client";

import { cn } from "@/utils";

interface RiskMeterProps {
  level: "low" | "medium" | "high";
  className?: string;
}

export default function RiskMeter({ level, className }: RiskMeterProps) {
  const config = {
    low: {
      label: "Low Risk",
      color: "#10B981",
      bg: "bg-bullish/10",
      border: "border-bullish/20",
      text: "text-bullish",
      bars: 1,
      description: "Conservative position with favorable risk-reward.",
    },
    medium: {
      label: "Medium Risk",
      color: "#F59E0B",
      bg: "bg-warning/10",
      border: "border-warning/20",
      text: "text-warning",
      bars: 2,
      description: "Moderate risk. Use appropriate position sizing.",
    },
    high: {
      label: "High Risk",
      color: "#EF4444",
      bg: "bg-bearish/10",
      border: "border-bearish/20",
      text: "text-bearish",
      bars: 3,
      description: "High volatility. Strict stop-loss recommended.",
    },
  };

  const c = config[level];

  return (
    <div className={cn("glass-card p-4", className)}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-white/40 uppercase tracking-widest">
          Risk Level
        </span>
        <span className={cn("text-sm font-semibold", c.text)}>{c.label}</span>
      </div>

      {/* Bar gauge */}
      <div className="flex gap-1.5 mb-3">
        {[1, 2, 3].map((bar) => (
          <div
            key={bar}
            className="flex-1 h-2 rounded-full transition-all duration-500"
            style={{
              background:
                bar <= c.bars
                  ? c.color
                  : "rgba(255,255,255,0.06)",
              boxShadow: bar <= c.bars ? `0 0 8px ${c.color}60` : "none",
            }}
          />
        ))}
      </div>

      <p className="text-xs text-white/40 leading-relaxed">{c.description}</p>
    </div>
  );
}
