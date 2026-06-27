"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, TrendingUp, TrendingDown, Brain, Upload, BarChart2, Shield, Zap, ChevronRight, Star, Check } from "lucide-react";
import AnimatedBackground from "@/components/animations/AnimatedBackground";
import MouseGlow from "@/components/animations/MouseGlow";
import TickerTape from "@/components/stock/TickerTape";
import StockSearch from "@/components/stock/StockSearch";
import { MOCK_STOCKS } from "@/services/mockData";
import { formatPercent } from "@/utils";
import { cn } from "@/utils";

const FEATURES = [
  { icon: Brain, title: "AI Predictions", desc: "Machine learning models trained on decades of market data to forecast price movements with confidence scores.", color: "#007BFF" },
  { icon: Upload, title: "Chart Analysis", desc: "Upload any chart screenshot. Our AI detects patterns, support/resistance, candlestick formations instantly.", color: "#00D4FF" },
  { icon: BarChart2, title: "Technical Indicators", desc: "RSI, MACD, Bollinger Bands, EMA, VWAP, Stoch RSI, ADX, CCI — all computed in real-time.", color: "#00FFB2" },
  { icon: TrendingUp, title: "News Sentiment", desc: "AI-powered news aggregation with sentiment scoring across thousands of financial sources.", color: "#A855F7" },
  { icon: Shield, title: "Risk Analysis", desc: "Every prediction comes with a risk meter and detailed explanation — never trade blind again.", color: "#F59E0B" },
  { icon: Zap, title: "AI Chat", desc: "Ask anything about stocks, indicators, or chart patterns. Your personal AI analyst, available 24/7.", color: "#EF4444" },
];

const STATS = [
  { value: "94.2%", label: "Prediction Accuracy" },
  { value: "50K+", label: "Active Traders" },
  { value: "1M+", label: "Charts Analyzed" },
  { value: "2ms", label: "Analysis Speed" },
];

const TESTIMONIALS = [
  { name: "Arjun Sharma", role: "Day Trader", text: "StockMind AI changed how I trade. The chart analysis feature alone is worth every rupee.", rating: 5 },
  { name: "Sarah Chen", role: "Portfolio Manager", text: "The AI predictions with confidence scores help me manage risk far better than before.", rating: 5 },
  { name: "Vikram Patel", role: "Retail Investor", text: "Finally, institutional-grade analysis available for retail investors. The UI is stunning.", rating: 5 },
];

const PRICING = [
  { name: "Free", price: "$0", period: "forever", features: ["5 AI analyses/month", "Basic technical indicators", "News sentiment", "1 watchlist"], cta: "Get Started", highlighted: false },
  { name: "Pro", price: "$29", period: "per month", features: ["Unlimited AI analyses", "Chart upload & analysis", "All 11 indicators", "AI chat (unlimited)", "Portfolio tracker", "Priority support"], cta: "Start Free Trial", highlighted: true },
  { name: "Enterprise", price: "Custom", period: "per month", features: ["Everything in Pro", "API access", "Team collaboration", "Custom AI models", "Dedicated manager", "SLA guarantee"], cta: "Contact Sales", highlighted: false },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-white overflow-hidden">
      <AnimatedBackground />
      <MouseGlow />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.05] backdrop-blur-xl"
        style={{ background: "rgba(5,7,11,0.8)" }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #007BFF, #00D4FF)", boxShadow: "0 0 16px rgba(0,123,255,0.4)" }}>
              <Zap size={16} className="text-white" fill="white" />
            </div>
            <span className="font-bold text-white">StockMind AI</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {["Features", "Pricing", "About AI"].map((item) => (
              <Link key={item} href={`/${item.toLowerCase().replace(" ", "")}`} className="text-sm text-white/50 hover:text-white transition-colors">
                {item}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="text-sm text-white/60 hover:text-white transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link href="/dashboard" className="btn-primary text-sm py-2 px-5">
              Launch App <ArrowRight size={14} className="inline ml-1" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-36 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-semibold text-accent uppercase tracking-widest">
              AI-Powered Stock Intelligence
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.08] tracking-tight mb-6"
          >
            The AI that reads
            <br />
            <span className="gradient-text">the market for you</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Upload a chart, search any stock, and receive AI-powered analysis with confidence scores, pattern detection, and plain-English explanations — in seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center mb-12"
          >
            <Link href="/dashboard" className="btn-primary px-8 py-4 text-base rounded-2xl">
              Start Analyzing Free
              <ArrowRight size={16} className="inline ml-2" />
            </Link>
            <Link href="/chart-upload" className="btn-secondary px-8 py-4 text-base rounded-2xl">
              Upload a Chart
              <Upload size={16} className="inline ml-2" />
            </Link>
          </motion.div>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="max-w-xl mx-auto mb-16"
          >
            <StockSearch placeholder="Search any stock — AAPL, TSLA, RELIANCE..." />
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold gradient-text-blue">{stat.value}</div>
                <div className="text-xs text-white/35 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Ticker tape */}
      <TickerTape />

      {/* Live Market Preview */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-3">Live Market at a Glance</h2>
            <p className="text-white/40">Real-time data for global markets — US & Indian stocks</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {MOCK_STOCKS.slice(0, 10).map((stock, i) => (
              <motion.div
                key={stock.symbol}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link href={`/stock?symbol=${stock.symbol}`} className="glass-card-hover p-4 block group">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="text-xs font-bold text-white">{stock.symbol}</div>
                      <div className="text-[10px] text-white/30 mt-0.5 truncate max-w-[80px]">{stock.name.split(" ")[0]}</div>
                    </div>
                    <div className={cn(
                      "text-[10px] font-semibold px-1.5 py-0.5 rounded-md",
                      stock.changePercent >= 0 ? "bg-bullish/10 text-bullish" : "bg-bearish/10 text-bearish"
                    )}>
                      {stock.changePercent >= 0 ? "▲" : "▼"}
                    </div>
                  </div>
                  <div className="text-sm font-bold text-white">
                    {stock.currency === "INR" ? "₹" : "$"}{stock.price.toFixed(2)}
                  </div>
                  <div className={cn(
                    "text-xs font-semibold mt-0.5",
                    stock.changePercent >= 0 ? "text-bullish" : "text-bearish"
                  )}>
                    {formatPercent(stock.changePercent)}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-xs font-semibold text-accent uppercase tracking-widest">Platform Features</span>
            <h2 className="text-4xl font-bold text-white mt-3 mb-4">
              Everything you need to trade smarter
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">
              Institutional-grade tools, now accessible to every investor.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="glass-card-hover p-6 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}30` }}
                  >
                    <Icon size={20} style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{feature.desc}</p>
                  <div className="flex items-center gap-1 mt-4 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ color: feature.color }}>
                    Learn more <ChevronRight size={12} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-xs font-semibold text-accent uppercase tracking-widest">Pricing</span>
            <h2 className="text-4xl font-bold text-white mt-3 mb-4">Simple, transparent pricing</h2>
            <p className="text-white/40">Start free. Upgrade when you're ready.</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5">
            {PRICING.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={cn(
                  "rounded-2xl p-6 border",
                  plan.highlighted
                    ? "border-primary/50 bg-primary/5"
                    : "border-white/[0.08] bg-white/[0.02]"
                )}
                style={plan.highlighted ? { boxShadow: "0 0 40px rgba(0,123,255,0.15)" } : {}}
              >
                {plan.highlighted && (
                  <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-3 bg-primary/10 inline-block px-2 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="text-sm font-semibold text-white/60 mb-1">{plan.name}</div>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                </div>
                <div className="text-xs text-white/30 mb-6">{plan.period}</div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/60">
                      <Check size={14} className="text-bullish flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={cn(
                    "block text-center py-3 rounded-xl text-sm font-semibold transition-all duration-200",
                    plan.highlighted
                      ? "bg-primary hover:bg-primary-hover text-white"
                      : "bg-white/[0.06] hover:bg-white/[0.1] text-white/80"
                  )}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-3">Loved by traders worldwide</h2>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-5"
              >
                <div className="flex mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-warning" fill="#F59E0B" />
                  ))}
                </div>
                <p className="text-sm text-white/60 leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/30">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 border-primary/20"
            style={{ boxShadow: "0 0 80px rgba(0,123,255,0.15)" }}
          >
            <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center" style={{ background: "linear-gradient(135deg, #007BFF, #00D4FF)", boxShadow: "0 0 30px rgba(0,123,255,0.5)" }}>
              <Zap size={28} className="text-white" fill="white" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Start trading with AI<br />by your side
            </h2>
            <p className="text-white/40 mb-8 text-lg">
              Join 50,000+ traders who use StockMind AI daily.
            </p>
            <Link href="/dashboard" className="btn-primary px-10 py-4 text-base rounded-2xl inline-flex items-center gap-2">
              Launch Dashboard Free
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #007BFF, #00D4FF)" }}>
              <Zap size={14} className="text-white" fill="white" />
            </div>
            <span className="text-sm font-semibold text-white/60">StockMind AI</span>
          </div>
          <p className="text-xs text-white/25">
            © 2024 StockMind AI. For educational purposes only. Not financial advice.
          </p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Contact"].map((l) => (
              <Link key={l} href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">{l}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
