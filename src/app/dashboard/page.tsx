"use client";

import { motion } from "framer-motion";
import {
  TrendingUp, TrendingDown, Activity, Eye, BarChart2,
  Globe, Clock, ArrowUpRight
} from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  getMarketOverview,
  generateCandleData,
  MOCK_WATCHLIST,
  formatCurrency,
  formatLargeNumber,
  formatVolume,
} from "@/services/mockData";
import { formatPercent, formatTimeAgo } from "@/utils";
import { cn } from "@/utils";

const MiniChart = dynamic(() => import("@/components/charts/MiniChart"), { ssr: false });

const marketData = getMarketOverview();

function generateSparkline(positive: boolean) {
  let v = 100;
  return Array.from({ length: 20 }, () => {
    v += (Math.random() - (positive ? 0.42 : 0.58)) * 4;
    return parseFloat(v.toFixed(2));
  });
}

function MarketIndexCard({ index }: { index: (typeof marketData.indices)[0] }) {
  const pos = index.changePercent >= 0;
  return (
    <div className="glass-card-hover p-4">
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="text-xs text-white/40 font-medium">{index.name}</div>
          <div className="text-lg font-bold text-white mt-0.5">{index.value.toLocaleString()}</div>
        </div>
        <div className={cn("text-xs font-bold px-2 py-1 rounded-lg", pos ? "bg-bullish/10 text-bullish" : "bg-bearish/10 text-bearish")}>
          {pos ? "▲" : "▼"} {Math.abs(index.changePercent).toFixed(2)}%
        </div>
      </div>
      <MiniChart data={generateSparkline(pos)} positive={pos} height={40} />
    </div>
  );
}

function FearGreedGauge({ value, label }: { value: number; label: string }) {
  const angle = (value / 100) * 180 - 90;
  const colors = ["#EF4444", "#F59E0B", "#10B981"];
  const color = value < 30 ? colors[0] : value < 60 ? colors[1] : colors[2];

  return (
    <div className="glass-card p-5 flex flex-col items-center">
      <div className="text-xs font-medium text-white/40 uppercase tracking-widest mb-4">Fear & Greed</div>
      <div className="relative w-32 h-16 mb-3">
        <svg viewBox="0 0 100 54" className="w-full">
          <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" strokeLinecap="round" />
          <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={`${(value / 100) * 126} 126`}
            style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
          <line x1="50" y1="50" x2={50 + 28 * Math.cos((angle * Math.PI) / 180)} y2={50 + 28 * Math.sin((angle * Math.PI) / 180)}
            stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="50" cy="50" r="3" fill={color} />
        </svg>
      </div>
      <div className="text-2xl font-bold" style={{ color }}>{value}</div>
      <div className="text-xs text-white/40 mt-1">{label}</div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-white"
          >
            Dashboard
          </motion.h1>
          <p className="text-sm text-white/40 mt-0.5 flex items-center gap-1.5">
            <Clock size={12} />
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            <span className="w-1 h-1 rounded-full bg-bullish inline-block animate-pulse" />
            <span className="text-bullish text-xs">Markets Open</span>
          </p>
        </div>
        <Link href="/stock" className="btn-primary text-sm py-2">
          <BarChart2 size={14} className="inline mr-1.5" />
          Analyze Stock
        </Link>
      </div>

      {/* Market indices */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Globe size={14} className="text-white/40" />
          <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">Global Markets</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {marketData.indices.map((index) => (
            <MarketIndexCard key={index.symbol} index={index} />
          ))}
        </div>
      </motion.div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Left: Watchlist */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Eye size={15} className="text-white/40" />
              <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">Watchlist</span>
            </div>
            <Link href="/stock" className="text-xs text-primary hover:text-accent transition-colors">Add</Link>
          </div>
          <div className="space-y-1">
            {MOCK_WATCHLIST.map((item, i) => (
              <Link
                key={item.symbol}
                href={`/stock?symbol=${item.symbol}`}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.04] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-[9px] font-bold text-primary">{item.symbol.substring(0, 2)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white">{item.symbol}</div>
                  <div className="text-xs text-white/30 truncate">{item.name.split(" ")[0]}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-white">${item.price.toFixed(2)}</div>
                  <div className={cn("text-xs font-semibold", item.changePercent >= 0 ? "text-bullish" : "text-bearish")}>
                    {formatPercent(item.changePercent)}
                  </div>
                </div>
                <MiniChart data={generateSparkline(item.changePercent >= 0)} positive={item.changePercent >= 0} height={32} />
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Center: Top movers */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Activity size={15} className="text-white/40" />
            <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">Top Movers</span>
          </div>
          <div className="space-y-1">
            {[...marketData.topGainers.slice(0, 3), ...marketData.topLosers.slice(0, 3)].map((stock) => (
              <Link
                key={stock.symbol + "mover"}
                href={`/stock?symbol=${stock.symbol}`}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center",
                    stock.changePercent >= 0 ? "bg-bullish/10" : "bg-bearish/10"
                  )}>
                    {stock.changePercent >= 0 ? (
                      <TrendingUp size={12} className="text-bullish" />
                    ) : (
                      <TrendingDown size={12} className="text-bearish" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{stock.symbol}</div>
                    <div className="text-xs text-white/30">{stock.sector}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-white">${stock.price.toFixed(2)}</div>
                  <div className={cn("text-xs font-bold", stock.changePercent >= 0 ? "text-bullish" : "text-bearish")}>
                    {formatPercent(stock.changePercent)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Right: Fear & Greed + Quick actions */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <FearGreedGauge value={marketData.fearGreedIndex} label={marketData.fearGreedLabel} />

          <div className="glass-card p-5">
            <div className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4">Quick Actions</div>
            <div className="space-y-2">
              {[
                { label: "Analyze a Chart", href: "/chart-upload", icon: BarChart2, color: "#007BFF" },
                { label: "Get AI Prediction", href: "/prediction", icon: Activity, color: "#00D4FF" },
                { label: "Chat with AI", href: "/chat", icon: ArrowUpRight, color: "#00FFB2" },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.label}
                    href={action.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] transition-all duration-200 group"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${action.color}15`, border: `1px solid ${action.color}30` }}>
                      <Icon size={15} style={{ color: action.color }} />
                    </div>
                    <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">{action.label}</span>
                    <ArrowUpRight size={13} className="ml-auto text-white/20 group-hover:text-white/50 transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Most active stocks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="glass-card p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart2 size={15} className="text-white/40" />
            <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">Most Active</span>
          </div>
          <Link href="/stock" className="text-xs text-primary hover:text-accent transition-colors flex items-center gap-1">
            View all <ArrowUpRight size={11} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-white/25 uppercase tracking-widest">
                {["Symbol", "Name", "Price", "Change", "Volume", "Market Cap", ""].map((h) => (
                  <th key={h} className="pb-3 text-left font-medium pr-4 last:text-right">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {marketData.mostActive.map((stock) => (
                <tr key={stock.symbol} className="border-t border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 pr-4 font-bold text-white">{stock.symbol}</td>
                  <td className="py-3 pr-4 text-white/60 truncate max-w-[140px]">{stock.name}</td>
                  <td className="py-3 pr-4 font-mono font-semibold text-white">
                    {stock.currency === "INR" ? "₹" : "$"}{stock.price.toFixed(2)}
                  </td>
                  <td className={cn("py-3 pr-4 font-semibold", stock.changePercent >= 0 ? "text-bullish" : "text-bearish")}>
                    {formatPercent(stock.changePercent)}
                  </td>
                  <td className="py-3 pr-4 text-white/40 font-mono">{formatVolume(stock.volume)}</td>
                  <td className="py-3 pr-4 text-white/40">{formatLargeNumber(stock.marketCap)}</td>
                  <td className="py-3 text-right">
                    <Link href={`/stock?symbol=${stock.symbol}`} className="text-xs text-primary hover:text-accent transition-colors">
                      Analyze →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
