"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Image as ImageIcon, Brain, CheckCircle, TrendingUp, TrendingDown, AlertTriangle, X } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ConfidenceMeter from "@/components/ui/ConfidenceMeter";
import RiskMeter from "@/components/ui/RiskMeter";
import { cn } from "@/utils";
import toast from "react-hot-toast";
import type { ChartAnalysis } from "@/types";
import { generateChartAnalysis } from "@/services/mockData";

type AnalysisState = "idle" | "uploading" | "analyzing" | "done" | "error";

export default function ChartUploadPage() {
  const [state, setState] = useState<AnalysisState>("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ChartAnalysis | null>(null);
  const [aiExplanation, setAiExplanation] = useState<string>("");

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    // Preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);

    setState("uploading");

    // Simulate upload delay
    await new Promise((r) => setTimeout(r, 800));
    setState("analyzing");

    try {
      // Call API route for AI analysis
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/analyze-chart", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysis(data.analysis);
        setAiExplanation(data.explanation || "");
      } else {
        // Fallback to mock
        await new Promise((r) => setTimeout(r, 1500));
        const mockAnalysis = generateChartAnalysis();
        setAnalysis(mockAnalysis);
        setAiExplanation(mockAnalysis.explanation);
      }

      setState("done");
      toast.success("Analysis complete!");
    } catch {
      // Use mock data as fallback
      await new Promise((r) => setTimeout(r, 1500));
      const mockAnalysis = generateChartAnalysis();
      setAnalysis(mockAnalysis);
      setAiExplanation(mockAnalysis.explanation);
      setState("done");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
    maxFiles: 1,
    disabled: state === "uploading" || state === "analyzing",
  });

  const reset = () => {
    setState("idle");
    setPreview(null);
    setAnalysis(null);
    setAiExplanation("");
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">AI Chart Analysis</h1>
          <p className="text-sm text-white/40">
            Upload any chart screenshot — TradingView, Groww, Zerodha, Yahoo Finance, or any other platform.
          </p>
        </div>

        {/* Upload zone */}
        <AnimatePresence mode="wait">
          {state === "idle" || state === "uploading" || state === "analyzing" ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              {!preview ? (
                <div
                  {...getRootProps()}
                  className={cn(
                    "border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all duration-300",
                    isDragActive
                      ? "border-primary bg-primary/5"
                      : "border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.02]"
                  )}
                >
                  <input {...getInputProps()} />
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5">
                    <Upload size={24} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {isDragActive ? "Drop your chart here" : "Upload a chart screenshot"}
                  </h3>
                  <p className="text-sm text-white/40 mb-5">
                    Drag & drop or click to browse · PNG, JPG, WebP supported
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {["TradingView", "Groww", "Zerodha", "Yahoo Finance", "Angel One"].map((p) => (
                      <span key={p} className="text-xs px-2.5 py-1 rounded-full bg-white/[0.05] text-white/30 border border-white/[0.06]">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="glass-card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <ImageIcon size={16} className="text-primary" />
                      <span className="text-sm font-semibold text-white">Uploaded Chart</span>
                    </div>
                    <button onClick={reset} className="text-white/30 hover:text-white transition-colors">
                      <X size={18} />
                    </button>
                  </div>
                  <div className="relative rounded-xl overflow-hidden mb-4">
                    <img src={preview} alt="Chart" className="w-full object-contain max-h-80 rounded-xl" />
                    {(state === "uploading" || state === "analyzing") && (
                      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                          <Brain size={24} className="text-primary animate-pulse" />
                        </div>
                        <p className="text-white font-semibold mb-1">
                          {state === "uploading" ? "Uploading chart..." : "AI analyzing patterns..."}
                        </p>
                        <p className="text-white/40 text-sm">
                          {state === "analyzing" ? "Detecting trends, patterns & candlesticks" : ""}
                        </p>
                        {/* Progress bar */}
                        <div className="w-48 h-1 bg-white/[0.1] rounded-full mt-4 overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all duration-1000"
                            style={{ width: state === "uploading" ? "30%" : "80%", transition: "width 1.5s ease" }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ) : null}

          {/* Analysis Results */}
          {state === "done" && analysis && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              {/* Preview + summary */}
              <div className="grid sm:grid-cols-5 gap-5">
                <div className="sm:col-span-2 glass-card p-4">
                  <div className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">Your Chart</div>
                  {preview && (
                    <img src={preview} alt="Chart" className="w-full rounded-xl object-contain max-h-48" />
                  )}
                </div>

                <div className="sm:col-span-3 glass-card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest">Analysis Summary</h3>
                    <CheckCircle size={16} className="text-bullish" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-xs text-white/30 mb-1">Trend</div>
                      <div className={cn(
                        "text-base font-bold capitalize flex items-center gap-1.5",
                        analysis.trend === "bullish" ? "text-bullish" : analysis.trend === "bearish" ? "text-bearish" : "text-warning"
                      )}>
                        {analysis.trend === "bullish" ? <TrendingUp size={16} /> : analysis.trend === "bearish" ? <TrendingDown size={16} /> : <AlertTriangle size={16} />}
                        {analysis.trend}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-xs text-white/30 mb-1">Recommendation</div>
                      <div className="text-base font-bold text-white capitalize">{analysis.recommendation}</div>
                    </div>
                    {analysis.support.slice(0, 1).map((s) => (
                      <div key={s} className="p-3 rounded-xl bg-bullish/5 border border-bullish/10">
                        <div className="text-xs text-white/30 mb-1">Support</div>
                        <div className="text-base font-bold text-bullish">{s.toFixed(2)}</div>
                      </div>
                    ))}
                    {analysis.resistance.slice(0, 1).map((r) => (
                      <div key={r} className="p-3 rounded-xl bg-bearish/5 border border-bearish/10">
                        <div className="text-xs text-white/30 mb-1">Resistance</div>
                        <div className="text-base font-bold text-bearish">{r.toFixed(2)}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <ConfidenceMeter value={analysis.confidence} size={80} />
                    <RiskMeter level={analysis.riskLevel} className="flex-1" />
                  </div>
                </div>
              </div>

              {/* Patterns detected */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="glass-card p-5">
                  <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-4">Chart Patterns</h3>
                  <div className="space-y-3">
                    {analysis.patterns.map((p) => (
                      <div key={p.name} className="flex items-start justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                        <div>
                          <div className="text-sm font-semibold text-white">{p.name}</div>
                          <div className="text-xs text-white/40 mt-0.5 leading-relaxed">{p.description}</div>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 ml-3">
                          <span className={cn(p.type === "bullish" ? "badge-bullish" : p.type === "bearish" ? "badge-bearish" : "badge-neutral")}>
                            {p.type}
                          </span>
                          <span className="text-xs text-white/30">{p.confidence}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-5">
                  <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-4">Candlestick Patterns</h3>
                  <div className="space-y-3">
                    {analysis.candlesticks.map((c) => (
                      <div key={c.name} className="flex items-start justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                        <div>
                          <div className="text-sm font-semibold text-white">{c.name}</div>
                          <div className="text-xs text-white/40 mt-0.5 leading-relaxed">{c.description}</div>
                        </div>
                        <span className={cn("ml-3", c.type === "bullish" ? "badge-bullish" : c.type === "bearish" ? "badge-bearish" : "badge-neutral")}>
                          {c.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* AI Explanation */}
              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Brain size={16} className="text-accent" />
                  <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest">AI Explanation</h3>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">{aiExplanation || analysis.explanation}</p>
              </div>

              <button onClick={reset} className="btn-secondary w-full py-3">
                Analyze Another Chart
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Supported patterns info */}
        {state === "idle" && (
          <div className="grid sm:grid-cols-2 gap-5 mt-2">
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-3">Chart Patterns Detected</h3>
              <div className="flex flex-wrap gap-2">
                {["Head & Shoulders", "Double Top/Bottom", "Cup & Handle", "Triangle", "Flag", "Pennant", "Wedge", "Channel", "Rectangle"].map((p) => (
                  <span key={p} className="text-xs px-2.5 py-1 rounded-full bg-white/[0.05] text-white/50 border border-white/[0.06]">{p}</span>
                ))}
              </div>
            </div>
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-3">Candlestick Patterns</h3>
              <div className="flex flex-wrap gap-2">
                {["Hammer", "Doji", "Morning Star", "Evening Star", "Engulfing", "Three Soldiers", "Hanging Man", "Shooting Star"].map((p) => (
                  <span key={p} className="text-xs px-2.5 py-1 rounded-full bg-white/[0.05] text-white/50 border border-white/[0.06]">{p}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
