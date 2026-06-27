"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, PieChart, Plus, Trash2, DollarSign } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import dynamic from "next/dynamic";
import { generatePortfolio } from "@/services/mockData";
import { cn, formatPercent } from "@/utils";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const portfolio = generatePortfolio();

function AllocationChart() {
  const series = portfolio.items.map((i) => parseFloat(i.allocation.toFixed(1)));
  const labels = portfolio.items.map((i) => i.symbol);
  const colors = ["#007BFF", "#00D4FF", "#10B981", "#F59E0B", "#A855F7"];

  const options = {
    chart: { type: "donut" as const, background: "transparent" },
    labels,
    colors,
    legend: {
      position: "bottom" as const,
      labels: { colors: "#9CA3AF" },
      fontFamily: "var(--font-space-grotesk)",
      fontSize: "12px",
    },
    stroke: { width: 0 },
    dataLabels: {
      enabled: true,
      style: { fontFamily: "var(--font-space-grotesk)", fontSize: "11px" },
      formatter: (val: number) => `${val.toFixed(1)}%`,
    },
    tooltip: {
      theme: "dark",
      style: { fontFamily: "var(--font-space-grotesk)" },
      y: { formatter: (val: number) => `${val}%` },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "60%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Portfolio",
              style: { fontFamily: "var(--font-space-grotesk)", color: "#9CA3AF", fontSize: "12px" },
              formatter: () => `$${(portfolio.currentValue / 1000).toFixed(1)}K`,
            },
          },
        },
      },
    },
  };

  return (
    <Chart options={options} series={series} type="donut" height={280} />
  );
}

function PerformanceChart() {
  const data = Array.from({ length: 30 }, (_, i) => {
    const base = portfolio.totalInvested;
    return parseFloat((base * (1 + (i / 30) * 0.18 * (0.8 + Math.random() * 0.4))).toFixed(2));
  });

  const options = {
    chart: { type: "area" as const, background: "transparent", toolbar: { show: false }, sparkline: { enabled: false } },
    stroke: { curve: "smooth" as const, width: 2, colors: ["#007BFF"] },
    fill: {
      type: "gradient",
      gradient: { shadeIntensity: 1, opacityFrom: 0.2, opacityTo: 0, colorStops: [{ offset: 0, color: "#007BFF", opacity: 0.3 }, { offset: 100, color: "#007BFF", opacity: 0 }] },
    },
    grid: { borderColor: "rgba(255,255,255,0.04)", strokeDashArray: 3 },
    xaxis: {
      categories: Array.from({ length: 30 }, (_, i) => {
        const d = new Date(); d.setDate(d.getDate() - (29 - i));
        return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      }),
      labels: { style: { colors: "#6B7280", fontSize: "10px", fontFamily: "var(--font-space-grotesk)" } },
      axisBorder: { show: false }, axisTicks: { show: false },
    },
    yaxis: {
      labels: { style: { colors: "#6B7280", fontSize: "10px", fontFamily: "var(--font-space-grotesk)" }, formatter: (v: number) => `$${(v / 1000).toFixed(1)}K` },
    },
    tooltip: { theme: "dark", style: { fontFamily: "var(--font-space-grotesk)" }, y: { formatter: (v: number) => `$${v.toLocaleString()}` } },
  };

  return <Chart options={options} series={[{ name: "Portfolio Value", data }]} type="area" height={220} />;
}

export default function PortfolioPage() {
  const [showAddModal, setShowAddModal] = useState(false);

  const totalPL = portfolio.totalProfitLoss;
  const totalPLPct = portfolio.totalProfitLossPercent;
  const pos = totalPL >= 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Portfolio</h1>
            <p className="text-sm text-white/40 mt-0.5">Track your investments and performance</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary text-sm py-2.5"
          >
            <Plus size={14} className="inline mr-1.5" /> Add Stock
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Invested", value: `$${portfolio.totalInvested.toLocaleString()}`, sub: "", icon: DollarSign, color: "#007BFF" },
            { label: "Current Value", value: `$${portfolio.currentValue.toLocaleString()}`, sub: "", icon: PieChart, color: "#00D4FF" },
            { label: "Total P&L", value: `${pos ? "+" : ""}$${Math.abs(totalPL).toFixed(2)}`, sub: formatPercent(totalPLPct), icon: pos ? TrendingUp : TrendingDown, color: pos ? "#10B981" : "#EF4444" },
            { label: "Today's Change", value: `+$${portfolio.dailyChange.toFixed(2)}`, sub: formatPercent(portfolio.dailyChangePercent), icon: TrendingUp, color: "#10B981" },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs text-white/40">{card.label}</span>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${card.color}15` }}>
                    <Icon size={14} style={{ color: card.color }} />
                  </div>
                </div>
                <div className="text-xl font-bold text-white">{card.value}</div>
                {card.sub && <div className={cn("text-xs font-semibold mt-0.5", pos ? "text-bullish" : "text-bearish")}>{card.sub}</div>}
              </motion.div>
            );
          })}
        </div>

        {/* Charts row */}
        <div className="grid sm:grid-cols-3 gap-5">
          <div className="glass-card p-5">
            <div className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-2">Allocation</div>
            <AllocationChart />
          </div>
          <div className="sm:col-span-2 glass-card p-5">
            <div className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-2">30-Day Performance</div>
            <PerformanceChart />
          </div>
        </div>

        {/* Holdings table */}
        <div className="glass-card p-5">
          <div className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4">Holdings</div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-white/25 uppercase tracking-widest">
                  {["Stock", "Qty", "Avg Buy", "Current", "Invested", "Value", "P&L", "Allocation", ""].map((h) => (
                    <th key={h} className="pb-3 text-left font-medium pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {portfolio.items.map((item) => {
                  const itemPos = item.profitLoss >= 0;
                  return (
                    <tr key={item.id} className="border-t border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                            <span className="text-[9px] font-bold text-primary">{item.symbol.substring(0, 2)}</span>
                          </div>
                          <div>
                            <div className="font-bold text-white">{item.symbol}</div>
                            <div className="text-xs text-white/30">{item.name.split(" ")[0]}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 text-white/70">{item.quantity}</td>
                      <td className="py-3.5 pr-4 font-mono text-white/70">${item.avgBuyPrice.toFixed(2)}</td>
                      <td className="py-3.5 pr-4 font-mono font-semibold text-white">${item.currentPrice.toFixed(2)}</td>
                      <td className="py-3.5 pr-4 text-white/60">${item.totalInvested.toLocaleString()}</td>
                      <td className="py-3.5 pr-4 font-semibold text-white">${item.currentValue.toFixed(2)}</td>
                      <td className={cn("py-3.5 pr-4 font-bold", itemPos ? "text-bullish" : "text-bearish")}>
                        {itemPos ? "+" : ""}${item.profitLoss.toFixed(2)}
                        <div className="text-xs font-semibold opacity-70">{formatPercent(item.profitLossPercent)}</div>
                      </td>
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full max-w-[60px]">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${item.allocation}%` }} />
                          </div>
                          <span className="text-xs text-white/40">{item.allocation.toFixed(1)}%</span>
                        </div>
                      </td>
                      <td className="py-3.5">
                        <button className="text-white/20 hover:text-bearish transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
