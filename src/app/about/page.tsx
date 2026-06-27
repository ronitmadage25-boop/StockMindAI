"use client";
import { motion } from "framer-motion";
import { Brain, Shield, Zap, Target, BarChart2, TrendingUp } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";

const HOW_IT_WORKS = [
  { icon: BarChart2, title: "Data Ingestion", desc: "We aggregate real-time price data, volume, options flow, and news from hundreds of sources every second.", color: "#007BFF" },
  { icon: Brain, title: "AI Processing", desc: "Multiple ML models — including transformer-based vision models and time-series networks — analyze patterns simultaneously.", color: "#00D4FF" },
  { icon: Target, title: "Confidence Scoring", desc: "Each prediction is assigned a confidence score based on signal agreement, volatility regime, and historical accuracy.", color: "#00FFB2" },
  { icon: Shield, title: "Risk Assessment", desc: "Risk level is computed using ATR, implied volatility, sector correlation, and macro factor exposure.", color: "#F59E0B" },
  { icon: Zap, title: "Instant Analysis", desc: "Results are returned in milliseconds — faster than any human analyst could process the same information.", color: "#A855F7" },
  { icon: TrendingUp, title: "Continuous Learning", desc: "Our models retrain daily on new market data, continuously improving prediction accuracy over time.", color: "#EF4444" },
];

export default function AboutPage() {
  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center py-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-20 h-20 rounded-3xl mx-auto mb-6 flex items-center justify-center" style={{ background: "linear-gradient(135deg, #007BFF, #00D4FF)", boxShadow: "0 0 40px rgba(0,123,255,0.4)" }}>
            <Brain size={36} className="text-white" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-3xl font-bold text-white mb-3">About StockMind AI</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/50 leading-relaxed max-w-xl mx-auto">
            StockMind AI is a next-generation financial intelligence platform that combines computer vision, natural language processing, and quantitative finance to give every investor an edge.
          </motion.p>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-bold text-white mb-2">Our Mission</h2>
          <p className="text-white/60 leading-relaxed">
            Institutional investors have long had access to sophisticated AI tools for market analysis. We believe retail investors deserve the same advantage. StockMind AI democratizes access to institutional-grade AI analysis — making it available to anyone, anywhere.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white mb-5">How the AI Works</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {HOW_IT_WORKS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="glass-card p-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}>
                    <Icon size={18} style={{ color: item.color }} />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="glass-card p-6 border border-warning/10">
          <h2 className="text-sm font-bold text-warning mb-2 uppercase tracking-widest">⚠ Disclaimer</h2>
          <p className="text-sm text-white/50 leading-relaxed">
            StockMind AI is for educational and informational purposes only. Nothing on this platform constitutes financial advice. Always conduct your own research and consult a licensed financial advisor before making investment decisions. Past AI accuracy does not guarantee future results.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
