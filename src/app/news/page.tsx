"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Newspaper, TrendingUp, TrendingDown, Minus, ExternalLink, RefreshCw } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StockSearch from "@/components/stock/StockSearch";
import { generateNewsSentiment } from "@/services/mockData";
import { cn } from "@/utils";
import type { Stock, NewsSentiment } from "@/types";

export default function NewsPage() {
  const [stock, setStock] = useState<Stock | null>(null);
  const [sentiment, setSentiment] = useState<NewsSentiment | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSelect = async (s: Stock) => {
    setStock(s);
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setSentiment(generateNewsSentiment(s.symbol));
    setLoading(false);
  };

  const getSentIcon = () => {
    if (!sentiment) return null;
    if (sentiment.overall === "positive") return <TrendingUp size={16} />;
    if (sentiment.overall === "negative") return <TrendingDown size={16} />;
    return <Minus size={16} />;
  };

  const sentColor = !sentiment ? "" : sentiment.overall === "positive" ? "text-bullish" : sentiment.overall === "negative" ? "text-bearish" : "text-warning";

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">News & Sentiment</h1>
          <p className="text-sm text-white/40">AI-powered news aggregation with sentiment analysis</p>
        </div>
        <div className="glass-card p-5">
          <label className="text-xs font-semibold text-white/40 uppercase tracking-widest block mb-2">Select Stock</label>
          <StockSearch onSelect={handleSelect} />
        </div>
        {loading && (
          <div className="glass-card p-8 text-center">
            <RefreshCw size={28} className="text-primary animate-spin mx-auto mb-3" />
            <p className="text-white/60">Analyzing news sentiment for {stock?.symbol}...</p>
          </div>
        )}
        {sentiment && !loading && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest">Overall Sentiment</h3>
                <span className={cn("flex items-center gap-1.5 font-bold capitalize", sentColor)}>
                  {getSentIcon()}{sentiment.overall} · {Math.round(sentiment.score * 100)}%
                </span>
              </div>
              <div className="flex gap-3 mb-4">
                {([["Positive", sentiment.positive, "#10B981"], ["Neutral", sentiment.neutral, "#F59E0B"], ["Negative", sentiment.negative, "#EF4444"]] as [string, number, string][]).map(([label, val, color]) => (
                  <div key={label} className="flex-1 p-3 rounded-xl border border-white/[0.06] bg-white/[0.02] text-center">
                    <div className="text-xl font-bold text-white">{val}%</div>
                    <div className="h-1 rounded-full mt-2 mb-1" style={{ background: color, opacity: 0.7 }} />
                    <div className="text-xs text-white/30">{label}</div>
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                <div className="text-xs font-semibold text-primary/70 uppercase tracking-widest mb-2">AI Summary</div>
                <p className="text-sm text-white/70 leading-relaxed">{sentiment.aiSummary}</p>
              </div>
            </div>
            <div className="space-y-3">
              {sentiment.articles.map((article) => (
                <motion.div key={article.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card-hover p-4 flex items-start gap-3">
                  <div className={cn("w-2 h-2 rounded-full mt-2 flex-shrink-0", article.sentiment === "positive" ? "bg-bullish" : article.sentiment === "negative" ? "bg-bearish" : "bg-warning")} />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white mb-1">{article.title}</div>
                    <div className="text-xs text-white/40 leading-relaxed mb-2">{article.summary}</div>
                    <div className="flex items-center gap-3 text-xs text-white/25">
                      <span>{article.source}</span>
                      <span>·</span>
                      <span>{new Date(article.publishedAt).toLocaleTimeString()}</span>
                      <span className={cn("ml-auto font-semibold", article.sentiment === "positive" ? "text-bullish" : article.sentiment === "negative" ? "text-bearish" : "text-warning")}>
                        {article.sentiment}
                      </span>
                    </div>
                  </div>
                  <a href={article.url} className="text-white/20 hover:text-white/60 transition-colors flex-shrink-0 mt-1"><ExternalLink size={14} /></a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
        {!stock && !loading && (
          <div className="glass-card p-12 text-center">
            <Newspaper size={40} className="text-white/10 mx-auto mb-4" />
            <p className="text-white/40">Search for a stock to see news sentiment analysis</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
