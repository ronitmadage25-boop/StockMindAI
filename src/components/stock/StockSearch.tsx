"use client";

import { useState, useEffect, useRef } from "react";
import { Search, TrendingUp, TrendingDown, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { searchStocks } from "@/services/mockData";
import { formatPercent } from "@/utils";
import type { Stock } from "@/types";
import { cn } from "@/utils";

interface StockSearchProps {
  className?: string;
  onSelect?: (stock: Stock) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export default function StockSearch({
  className,
  onSelect,
  placeholder = "Search stocks — AAPL, TSLA, NVDA...",
  autoFocus = false,
}: StockSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Stock[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (autoFocus && inputRef.current) inputRef.current.focus();
  }, [autoFocus]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length === 0) {
      setResults(searchStocks("").slice(0, 6));
    } else {
      setResults(searchStocks(trimmed));
    }
  }, [query]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSelect = (stock: Stock) => {
    setQuery("");
    setIsOpen(false);
    if (onSelect) {
      onSelect(stock);
    } else {
      router.push(`/stock?symbol=${stock.symbol}`);
    }
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div
        className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200",
          focused
            ? "bg-white/[0.07] border-primary/50 shadow-[0_0_0_3px_rgba(0,123,255,0.1)]"
            : "bg-white/[0.04] border-white/[0.08] hover:border-white/[0.15]"
        )}
      >
        <Search size={16} className="text-white/30 flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            setFocused(true);
            setIsOpen(true);
          }}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm text-white placeholder-white/25 outline-none"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setIsOpen(false); }}
            className="text-white/30 hover:text-white/60 transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-white/[0.1] overflow-hidden z-50"
            style={{ background: "#0F1320", boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}
          >
            <div className="px-3 py-2 border-b border-white/[0.06]">
              <span className="text-[11px] font-medium text-white/25 uppercase tracking-widest">
                {query ? "Search Results" : "Popular"}
              </span>
            </div>
            {results.map((stock, i) => (
              <button
                key={stock.symbol}
                onMouseDown={() => handleSelect(stock)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/[0.05] transition-colors text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-[10px] font-bold text-primary">
                    {stock.symbol.substring(0, 2)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{stock.symbol}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-white/40">
                      {stock.exchange}
                    </span>
                  </div>
                  <span className="text-xs text-white/40 truncate block">{stock.name}</span>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-sm font-semibold text-white">
                    {stock.currency === "INR" ? "₹" : "$"}{stock.price.toFixed(2)}
                  </div>
                  <div
                    className={cn(
                      "text-xs font-medium flex items-center gap-0.5 justify-end",
                      stock.changePercent >= 0 ? "text-bullish" : "text-bearish"
                    )}
                  >
                    {stock.changePercent >= 0 ? (
                      <TrendingUp size={11} />
                    ) : (
                      <TrendingDown size={11} />
                    )}
                    {formatPercent(stock.changePercent)}
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
