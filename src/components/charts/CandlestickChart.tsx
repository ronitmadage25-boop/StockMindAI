"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { generateCandleData } from "@/services/mockData";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface CandlestickChartProps {
  symbol: string;
  height?: number;
}

const TIMEFRAMES = ["1D", "1W", "1M", "3M", "6M", "1Y"] as const;

export default function CandlestickChart({ symbol, height = 360 }: CandlestickChartProps) {
  const [timeframe, setTimeframe] = useState<string>("3M");

  const dayMap: Record<string, number> = {
    "1D": 1, "1W": 7, "1M": 30, "3M": 90, "6M": 180, "1Y": 365,
  };

  const rawData = useMemo(() => generateCandleData(dayMap[timeframe] ?? 90), [timeframe]);

  const candleData = useMemo(
    () => rawData.map((d) => ({ x: new Date(d.time), y: [d.open, d.high, d.low, d.close] })),
    [rawData]
  );

  const volumeData = useMemo(
    () => rawData.map((d) => ({ x: new Date(d.time), y: d.volume })),
    [rawData]
  );

  const options = useMemo(
    () => ({
      chart: {
        type: "candlestick" as const,
        background: "transparent",
        foreColor: "#6B7280",
        toolbar: { show: true, tools: { download: false, selection: true, zoom: true, zoomin: true, zoomout: true, pan: true } },
        animations: { enabled: true, speed: 600 },
      },
      theme: { mode: "dark" as const },
      plotOptions: {
        candlestick: {
          colors: { upward: "#10B981", downward: "#EF4444" },
          wick: { useFillColor: true },
        },
      },
      grid: {
        borderColor: "rgba(255,255,255,0.05)",
        strokeDashArray: 3,
        xaxis: { lines: { show: false } },
        yaxis: { lines: { show: true } },
      },
      xaxis: {
        type: "datetime" as const,
        labels: {
          style: { colors: "#6B7280", fontSize: "11px", fontFamily: "var(--font-space-grotesk)" },
        },
        axisBorder: { show: false },
        axisTicks: { show: false },
        tooltip: { enabled: false },
      },
      yaxis: {
        tooltip: { enabled: true },
        labels: {
          style: { colors: "#6B7280", fontSize: "11px", fontFamily: "var(--font-space-grotesk)" },
          formatter: (val: number) => `$${val.toFixed(2)}`,
        },
      },
      tooltip: {
        theme: "dark",
        style: { fontFamily: "var(--font-space-grotesk)", fontSize: "12px" },
        custom: ({ seriesIndex, dataPointIndex, w }: { seriesIndex: number; dataPointIndex: number; w: { globals: { seriesNames: string[]; initialSeries: { data: { x: Date; y: number[] }[] }[] } } }) => {
          const o = w.globals.initialSeries[0].data[dataPointIndex];
          if (!o) return "";
          const [open, high, low, close] = o.y;
          const color = close >= open ? "#10B981" : "#EF4444";
          return `<div style="background:#0F1320;border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:12px;font-family:var(--font-space-grotesk)">
            <div style="color:#9CA3AF;font-size:11px;margin-bottom:6px">${new Date(o.x).toLocaleDateString()}</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;font-size:12px">
              <span style="color:#6B7280">O</span><span style="color:${color}">${open.toFixed(2)}</span>
              <span style="color:#6B7280">H</span><span style="color:${color}">${high.toFixed(2)}</span>
              <span style="color:#6B7280">L</span><span style="color:${color}">${low.toFixed(2)}</span>
              <span style="color:#6B7280">C</span><span style="color:${color};font-weight:700">${close.toFixed(2)}</span>
            </div>
          </div>`;
        },
      },
      responsive: [{ breakpoint: 640, options: { chart: { height: 260 } } }],
    }),
    []
  );

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest">
          Price Chart — {symbol}
        </h3>
        <div className="flex gap-1 bg-white/[0.04] p-1 rounded-lg border border-white/[0.06]">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all duration-200 ${
                timeframe === tf
                  ? "bg-primary text-white"
                  : "text-white/40 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>
      <Chart
        options={options}
        series={[{ name: symbol, data: candleData }]}
        type="candlestick"
        height={height}
      />
    </div>
  );
}
