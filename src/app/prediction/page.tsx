"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, TrendingUp, TrendingDown, Minus, ChevronDown, Bookmark, RefreshCw } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StockSearch from "@/components/stock/StockSearch";
import ConfidenceMeter from "@/components/ui/ConfidenceMeter";
import RiskMeter from "@/components/ui/RiskMeter";
import { generatePrediction } from "@/services/mockData";
import { useAppStore } from "@/lib/store";
import { cn, generateId } from "@/utils";
import type { Stock, Prediction } from "@/types";
import toast from "react-hot-toast";

const TIMEFRAMES = [
  { id: "1d" as const, label: "Tomorrow", desc: "Next 24 hours" },
  { id: "1w" as const, label: "Next Week", desc: "7 day outlook" },
  { id: "1m" as const, label: "Next Month", desc: "30 day outlook" },
];

function PredictionCard({ prediction }: { prediction: Prediction }) {
  const { saveReport } = useAppStore();

  const directionConfig = {
    bullish: { icon: TrendingUp, color: "text-bullish", bg: "bg-bullish/10", border: "border-bullish/20", label: "Bullish" },
    bearish: { icon: TrendingDown, color: "text-bearish", bg: "bg-bearish/10", border: "border-bearish/20", label: "Bearish" },
    neutral: { icon: Minus, color: "text-warning", bg: "bg-warning/10", border: "border-warning/20", label: "Neutral" },
  };

  const cfg = directionConfig[prediction.direction];
  const Icon = cfg.icon;
  const priceChange = prediction.targetPrice - prediction.currentPrice;
  const priceChangePct = (priceChange / prediction.currentPrice) * 100;

  const handleSave = () => {
    saveReport({
      id: generateId(),
      symbol: prediction.symbol,
      type: "prediction",
      title: `${prediction.symbol} ${prediction.direction} prediction`,
      summary: `${prediction.confidence}% confidence · ${prediction.timeframe}`,
      data: prediction,
      createdAt: new Date().toISOString(),
    });
    toast.success("Report saved!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      {/* Main result */}
      <div className="grid sm:grid-cols-3 gap-5">
        {/* Confidence + direction */}
        <div className="glass-card p-6 flex flex-col items-center justify-center">
          <ConfidenceMeter value={prediction.confidence} size={140} />
          <div className={cn("mt-5 flex items-center gap-2 text-2xl font-bold", cfg.color)}>
            <Icon size={24} />
            {cfg.label}
          </div>
          <div className="text-xs text-white/30 mt-1 uppercase tracking-widest">
            {prediction.timeframe === "1d" ? "Tomorrow" : prediction.timeframe === "1w" ? "Next Week" : "Next Month"}
          </div>
        </div>

        {/* Target price + signals */}
        <div className="sm:col-span-2 space-y-4">
          <div className="glass-card p-5">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="text-xs text-white/30 mb-1">Current</div>
                <div className="text-xl font-bold text-white">${prediction.currentPrice.toFixed(2)}</div>
              </div>
              <div className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="text-xs text-white/30 mb-1">Target</div>
                <div className={cn("text-xl font-bold", priceChange >= 0 ? "text-bullish" : "text-bearish")}>
                  ${prediction.targetPrice.toFixed(2)}
                </div>
              </div>
              <div className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="text-xs text-white/30 mb-1">Expected</div>
                <div className={cn("text-xl font-bold", priceChangePct >= 0 ? "text-bullish" : "text-bearish")}>
                  {priceChangePct >= 0 ? "+" : ""}{priceChangePct.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>

          {/* Technical signals */}
          <div className="glass-card p-5">
            <div className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">Technical Signals</div>
            <div className="space-y-2">
              {prediction.technicalSignals.map((sig) => (
                <div key={sig.indicator} className="flex items-center justify-between py-1.5 border-b border-white/[0.04] last:border-0">
                  <div>
                    <span className="text-sm font-medium text-white">{sig.indicator}</span>
                    <span className="text-xs text-white/30 ml-2 font-mono">{sig.value}</span>
                  </div>
                  <span className={cn(
                    sig.signal === "bullish" ? "badge-bullish" : sig.signal === "bearish" ? "badge-bearish" : "badge-neutral"
                  )}>
                    {sig.signal}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reasons */}
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Brain size={16} className="text-accent" />
          <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest">Why this prediction?</h3>
        </div>
        <ul className="space-y-3">
          {prediction.reasons.map((reason, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-3 text-sm text-white/70 leading-relaxed"
            >
              <span
                className="w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold"
                style={{ background: "rgba(0,123,255,0.15)", color: "#60a5fa" }}
              >
                {i + 1}
              </span>
              {reason}
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Risk + actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <RiskMeter level={prediction.riskLevel} className="sm:w-64" />
        <div className="flex-1 flex gap-3">
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] text-white/70 hover:text-white text-sm font-semibold transition-all duration-200"
          >
            <Bookmark size={15} /> Save Report
          </button>
        </div>
      </div>

      <p className="text-xs text-white/20 text-center">
        AI prediction for educational purposes only. Not financial advice. Past performance does not guarantee future results.
      </p>
    </motion.div>
  );
}

export default function PredictionPage() {
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [timeframe, setTimeframe] = useState<"1d" | "1w" | "1m">("1w");
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [loading, setLoading] = useState(false);

  const handleStockSelect = (stock: Stock) => {
    setSelectedStock(stock);
    setPrediction(null);
  };

  const handlePredict = async () => {
    if (!selectedStock) return;
    setLoading(true);
    setPrediction(null);
    await new Promise((r) => setTimeout(r, 1800));
    setPrediction(generatePrediction(selectedStock.symbol, timeframe));
    setLoading(false);
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">AI Prediction</h1>
          <p className="text-sm text-white/40">
            Get AI-powered price predictions with confidence scores and detailed reasoning.
          </p>
        </div>

        {/* Stock selector */}
        <div className="glass-card p-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-white/40 uppercase tracking-widest block mb-2">Select Stock</label>
            <StockSearch onSelect={handleStockSelect} />
          </div>

          {selectedStock && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/15">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <span className="text-xs font-bold text-primary">{selectedStock.symbol.substring(0, 2)}</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-white">{selectedStock.name}</div>
                <div className="text-xs text-white/40">{selectedStock.symbol} · {selectedStock.exchange}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-white">${selectedStock.price.toFixed(2)}</div>
                <div className={cn("text-xs font-semibold", selectedStock.changePercent >= 0 ? "text-bullish" : "text-bearish")}>
                  {selectedStock.changePercent >= 0 ? "+" : ""}{selectedStock.changePercent.toFixed(2)}%
                </div>
              </div>
            </motion.div>
          )}

          {/* Timeframe */}
          <div>
            <label className="text-xs font-semibold text-white/40 uppercase tracking-widest block mb-2">Prediction Timeframe</label>
            <div className="grid grid-cols-3 gap-2">
              {TIMEFRAMES.map((tf) => (
                <button
                  key={tf.id}
                  onClick={() => setTimeframe(tf.id)}
                  className={cn(
                    "p-3 rounded-xl border text-left transition-all duration-200",
                    timeframe === tf.id
                      ? "bg-primary/10 border-primary/30 text-white"
                      : "bg-white/[0.03] border-white/[0.08] text-white/50 hover:text-white hover:bg-white/[0.06]"
                  )}
                >
                  <div className="text-sm font-semibold">{tf.label}</div>
                  <div className="text-xs opacity-60 mt-0.5">{tf.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handlePredict}
            disabled={!selectedStock || loading}
            className={cn(
              "w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2",
              selectedStock && !loading
                ? "bg-primary hover:bg-primary-hover text-white"
                : "bg-white/[0.05] text-white/25 cursor-not-allowed"
            )}
            style={selectedStock && !loading ? { boxShadow: "0 0 20px rgba(0,123,255,0.3)" } : {}}
          >
            {loading ? (
              <>
                <RefreshCw size={15} className="animate-spin" />
                Analyzing with AI...
              </>
            ) : (
              <>
                <Brain size={15} />
                Generate AI Prediction
              </>
            )}
          </button>
        </div>

        {/* Loading state */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass-card p-8 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                <Brain size={28} className="text-primary animate-pulse" />
              </div>
              <div className="text-white font-semibold mb-2">AI is analyzing {selectedStock?.symbol}...</div>
              <div className="text-white/40 text-sm mb-5">Processing technical indicators, news sentiment & patterns</div>
              <div className="w-48 h-1 bg-white/[0.08] rounded-full mx-auto overflow-hidden">
                <div className="h-full bg-primary rounded-full animate-[loading_1.5s_ease_infinite]" style={{
                  animation: "shimmer 1.5s linear infinite",
                  backgroundImage: "linear-gradient(90deg, #007BFF 0%, #00D4FF 50%, #007BFF 100%)",
                  backgroundSize: "200% 100%",
                }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Prediction result */}
        <AnimatePresence>
          {prediction && !loading && <PredictionCard prediction={prediction} />}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
