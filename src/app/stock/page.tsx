"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Bookmark, BookmarkCheck, Share2, BarChart2, Building2, Globe } from "lucide-react";
import StockSearch from "@/components/stock/StockSearch";
import TechnicalPanel from "@/components/stock/TechnicalPanel";
import { ChartSkeleton } from "@/components/ui/Skeleton";
import dynamic from "next/dynamic";
import {
  getStockBySymbol,
  generateTechnicalIndicators,
  generateNewsSentiment,
  generatePrediction,
  formatLargeNumber,
  formatVolume,
  MOCK_STOCKS,
} from "@/services/mockData";
import { formatPercent } from "@/utils";
import { useAppStore } from "@/lib/store";
import { cn } from "@/utils";
import type { Stock } from "@/types";
import ConfidenceMeter from "@/components/ui/ConfidenceMeter";
import RiskMeter from "@/components/ui/RiskMeter";
import toast from "react-hot-toast";

const CandlestickChart = dynamic(() => import("@/components/charts/CandlestickChart"), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

function StockHeader({ stock }: { stock: Stock }) {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useAppStore();
  const inWatchlist = isInWatchlist(stock.symbol);
  const pos = stock.changePercent >= 0;

  const toggleWatchlist = () => {
    if (inWatchlist) {
      removeFromWatchlist(stock.symbol);
      toast.success(`Removed ${stock.symbol} from watchlist`);
    } else {
      addToWatchlist({ symbol: stock.symbol, name: stock.name, price: stock.price, change: stock.change, changePercent: stock.changePercent, addedAt: new Date().toISOString() });
      toast.success(`Added ${stock.symbol} to watchlist`);
    }
  };

  return (
    <div className="glass-card p-6">
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-bold text-primary">{stock.symbol.substring(0, 2)}</span>
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-start gap-3 mb-1">
            <h1 className="text-xl font-bold text-white">{stock.name}</h1>
            <span className="text-xs px-2 py-1 rounded-lg bg-white/[0.06] text-white/40 border border-white/[0.08]">
              {stock.exchange} · {stock.sector}
            </span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-white font-mono">
              {stock.currency === "INR" ? "₹" : "$"}{stock.price.toFixed(2)}
            </span>
            <span className={cn("flex items-center gap-1 text-lg font-semibold", pos ? "text-bullish" : "text-bearish")}>
              {pos ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
              {pos ? "+" : ""}{stock.change.toFixed(2)} ({formatPercent(stock.changePercent)})
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={toggleWatchlist}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border",
              inWatchlist
                ? "bg-primary/10 border-primary/30 text-blue-400"
                : "bg-white/[0.05] border-white/[0.1] text-white/60 hover:text-white hover:bg-white/[0.08]"
            )}
          >
            {inWatchlist ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            {inWatchlist ? "Watching" : "Watchlist"}
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border bg-white/[0.05] border-white/[0.1] text-white/60 hover:text-white hover:bg-white/[0.08]">
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {/* Key stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 pt-5 border-t border-white/[0.06]">
        {[
          { label: "Market Cap", value: formatLargeNumber(stock.marketCap) },
          { label: "Volume", value: formatVolume(stock.volume) },
          { label: "P/E Ratio", value: stock.peRatio.toFixed(1) },
          { label: "52W High", value: `${stock.currency === "INR" ? "₹" : "$"}${stock.week52High.toFixed(2)}` },
          { label: "52W Low", value: `${stock.currency === "INR" ? "₹" : "$"}${stock.week52Low.toFixed(2)}` },
          { label: "Exchange", value: stock.exchange },
          { label: "Sector", value: stock.sector },
          { label: "Currency", value: stock.currency },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="text-xs text-white/30 mb-1">{stat.label}</div>
            <div className="text-sm font-semibold text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      {stock.description && (
        <p className="text-sm text-white/40 leading-relaxed mt-4 pt-4 border-t border-white/[0.06]">
          {stock.description}
        </p>
      )}
    </div>
  );
}

function StockContent({ symbol }: { symbol: string }) {
  const stock = getStockBySymbol(symbol);
  const [activeTab, setActiveTab] = useState<"chart" | "technical" | "prediction" | "news">("chart");

  if (!stock) {
    return (
      <div className="text-center py-20">
        <div className="text-white/40 text-lg mb-2">Stock not found</div>
        <div className="text-white/20 text-sm">Try searching for AAPL, TSLA, NVDA, or any symbol</div>
      </div>
    );
  }

  const indicators = generateTechnicalIndicators(stock.price);
  const prediction = generatePrediction(symbol, "1w");
  const sentiment = generateNewsSentiment(symbol);

  const TABS = [
    { id: "chart" as const, label: "Price Chart" },
    { id: "technical" as const, label: "Technical" },
    { id: "prediction" as const, label: "AI Prediction" },
    { id: "news" as const, label: "News" },
  ];

  return (
    <div className="space-y-5">
      <StockHeader stock={stock} />

      {/* Tabs */}
      <div className="flex gap-1 bg-white/[0.03] p-1 rounded-xl border border-white/[0.06] w-fit">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
              activeTab === tab.id
                ? "bg-primary text-white shadow-lg"
                : "text-white/40 hover:text-white"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "chart" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <CandlestickChart symbol={symbol} height={400} />
        </motion.div>
      )}

      {activeTab === "technical" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <TechnicalPanel indicators={indicators} price={stock.price} />
        </motion.div>
      )}

      {activeTab === "prediction" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid sm:grid-cols-3 gap-5">
          <div className="glass-card p-6 flex flex-col items-center">
            <ConfidenceMeter value={prediction.confidence} size={140} />
            <div className={cn(
              "mt-4 text-lg font-bold capitalize",
              prediction.direction === "bullish" ? "text-bullish" : prediction.direction === "bearish" ? "text-bearish" : "text-warning"
            )}>
              {prediction.direction}
            </div>
            <div className="text-xs text-white/30 mt-1">AI Signal</div>
          </div>

          <div className="glass-card p-5 sm:col-span-2">
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-4">Why this prediction?</h3>
            <ul className="space-y-2.5">
              {prediction.reasons.map((reason, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                  {reason}
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between">
              <div>
                <div className="text-xs text-white/30 mb-1">Target Price</div>
                <div className="text-xl font-bold text-white">${prediction.targetPrice.toFixed(2)}</div>
              </div>
              <RiskMeter level={prediction.riskLevel} className="w-44" />
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === "news" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest">News Sentiment</h3>
            <span className={cn("badge-bullish", sentiment.overall === "negative" ? "badge-bearish" : sentiment.overall === "neutral" ? "badge-neutral" : "")}>
              {sentiment.overall} · {Math.round(sentiment.score * 100)}%
            </span>
          </div>
          <div className="flex gap-2 mb-5">
            {[["Positive", sentiment.positive, "bg-bullish"], ["Neutral", sentiment.neutral, "bg-warning"], ["Negative", sentiment.negative, "bg-bearish"]].map(([label, val, color]) => (
              <div key={label as string} className="flex-1 text-center">
                <div className="text-lg font-bold text-white">{val}%</div>
                <div className={`h-1.5 rounded-full ${color} mt-1 mb-1`} style={{ opacity: 0.7 }} />
                <div className="text-xs text-white/30">{label}</div>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 mb-5">
            <div className="text-xs font-semibold text-primary/70 uppercase tracking-widest mb-2">AI Summary</div>
            <p className="text-sm text-white/70 leading-relaxed">{sentiment.aiSummary}</p>
          </div>
          <div className="space-y-3">
            {sentiment.articles.map((article) => (
              <div key={article.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-colors">
                <div className={cn("w-2 h-2 rounded-full mt-1.5 flex-shrink-0", article.sentiment === "positive" ? "bg-bullish" : article.sentiment === "negative" ? "bg-bearish" : "bg-warning")} />
                <div className="flex-1">
                  <div className="text-sm font-medium text-white mb-0.5">{article.title}</div>
                  <div className="text-xs text-white/30">{article.source} · {new Date(article.publishedAt).toLocaleTimeString()}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

function StockPageInner() {
  const searchParams = useSearchParams();
  const symbol = searchParams.get("symbol");

  if (!symbol) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Stock Analysis</h1>
          <p className="text-sm text-white/40">Search and analyze any stock with AI-powered insights</p>
        </div>
        <div className="max-w-xl">
          <StockSearch autoFocus />
        </div>
        <div>
          <div className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">Popular Stocks</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {MOCK_STOCKS.slice(0, 6).map((stock) => (
              <a key={stock.symbol} href={`/stock?symbol=${stock.symbol}`}
                className="glass-card-hover p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">{stock.symbol.substring(0, 2)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-white">{stock.symbol}</div>
                  <div className="text-xs text-white/40 truncate">{stock.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-white">{stock.currency === "INR" ? "₹" : "$"}{stock.price.toFixed(2)}</div>
                  <div className={cn("text-xs font-semibold", stock.changePercent >= 0 ? "text-bullish" : "text-bearish")}>{formatPercent(stock.changePercent)}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return <StockContent symbol={symbol} />;
}

export default function StockPage() {
  return (
    <Suspense fallback={<div className="text-white/40">Loading...</div>}>
      <StockPageInner />
    </Suspense>
  );
}
