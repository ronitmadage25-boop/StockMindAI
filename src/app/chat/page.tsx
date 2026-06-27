"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Trash2, Zap, TrendingUp } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAppStore } from "@/lib/store";
import { cn } from "@/utils";
import { generateId } from "@/utils";
import type { ChatMessage } from "@/types";
import toast from "react-hot-toast";

const SUGGESTED_PROMPTS = [
  "Why might NVDA be bullish right now?",
  "Explain MACD and how to use it",
  "What is RSI and what does overbought mean?",
  "How do I identify a bull flag pattern?",
  "What's the difference between EMA and SMA?",
  "Explain support and resistance levels",
  "What is the fear & greed index?",
  "How does news sentiment affect stock prices?",
];

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}
    >
      <div
        className={cn(
          "w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5",
          isUser
            ? "bg-primary/20 border border-primary/30"
            : "bg-gradient-to-br from-primary to-accent"
        )}
        style={!isUser ? { boxShadow: "0 0 12px rgba(0,123,255,0.3)" } : {}}
      >
        {isUser ? (
          <User size={14} className="text-primary" />
        ) : (
          <Zap size={14} className="text-white" fill="white" />
        )}
      </div>

      <div
        className={cn(
          "max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed",
          isUser
            ? "bg-primary/15 border border-primary/20 text-white rounded-tr-sm"
            : "bg-white/[0.05] border border-white/[0.08] text-white/80 rounded-tl-sm"
        )}
      >
        {message.isLoading ? (
          <div className="flex gap-1 items-center py-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        ) : (
          <div className="whitespace-pre-wrap">{message.content}</div>
        )}
      </div>
    </motion.div>
  );
}

export default function ChatPage() {
  const { chatHistory, addChatMessage, clearChat } = useAppStore();
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: generateId(),
      role: "user",
      content: text.trim(),
      timestamp: new Date().toISOString(),
    };
    addChatMessage(userMsg);
    setInput("");
    setIsLoading(true);

    const loadingMsg: ChatMessage = {
      id: "loading",
      role: "assistant",
      content: "",
      timestamp: new Date().toISOString(),
      isLoading: true,
    };
    addChatMessage(loadingMsg);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatHistory, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      // Remove loading message
      const store = useAppStore.getState();
      const filteredHistory = store.chatHistory.filter((m) => m.id !== "loading");
      useAppStore.setState({ chatHistory: filteredHistory });

      let aiText = "";

      if (response.ok) {
        const data = await response.json();
        aiText = data.content || "I couldn't process that. Please try again.";
      } else {
        // Fallback responses
        const fallbacks: Record<string, string> = {
          macd: "MACD (Moving Average Convergence Divergence) is a trend-following momentum indicator. It shows the relationship between two EMAs (usually 12 and 26 periods). When the MACD line crosses above the signal line, it's bullish. When it crosses below, it's bearish. The histogram shows the difference between the two lines — growing histogram means strengthening momentum.",
          rsi: "RSI (Relative Strength Index) measures the speed and magnitude of price changes on a scale of 0-100. Above 70 = overbought (potential reversal down). Below 30 = oversold (potential reversal up). The sweet spot for bulls is RSI between 40-60 with an upward trend.",
          bull: "A bullish signal means the price is expected to move upward. Common bullish signals include: price above key EMAs, MACD bullish crossover, RSI between 50-65, increasing volume on up-days, and bullish chart patterns like bull flags or ascending triangles.",
        };

        const lower = text.toLowerCase();
        aiText = Object.entries(fallbacks).find(([k]) => lower.includes(k))?.[1]
          ?? `Great question about "${text}". As a financial AI assistant, I can help you understand technical analysis, indicators, and market concepts. In a production environment, this would connect to Claude's API for comprehensive, real-time analysis. For now, I'd recommend checking technical indicators like RSI, MACD, and EMA when analyzing any stock's momentum.`;
      }

      const aiMsg: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: aiText,
        timestamp: new Date().toISOString(),
      };
      addChatMessage(aiMsg);
    } catch {
      const store = useAppStore.getState();
      useAppStore.setState({ chatHistory: store.chatHistory.filter((m) => m.id !== "loading") });
      toast.error("Failed to send message");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto h-[calc(100vh-112px)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center" style={{ boxShadow: "0 0 16px rgba(0,123,255,0.4)" }}>
                <Zap size={16} className="text-white" fill="white" />
              </div>
              AI Chat
            </h1>
            <p className="text-sm text-white/40 mt-0.5">Ask anything about stocks, indicators, or charts</p>
          </div>
          {chatHistory.length > 0 && (
            <button
              onClick={() => { clearChat(); toast.success("Chat cleared"); }}
              className="flex items-center gap-1.5 text-xs text-white/30 hover:text-white/60 transition-colors px-3 py-2 rounded-lg hover:bg-white/[0.05]"
            >
              <Trash2 size={14} /> Clear
            </button>
          )}
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 pb-2">
          {chatHistory.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center h-full gap-8 text-center"
            >
              <div>
                <div
                  className="w-20 h-20 rounded-3xl mx-auto mb-5 flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #007BFF20, #00D4FF20)", border: "1px solid rgba(0,123,255,0.2)", boxShadow: "0 0 40px rgba(0,123,255,0.15)" }}
                >
                  <Bot size={32} className="text-accent" />
                </div>
                <h2 className="text-lg font-bold text-white mb-2">StockMind AI Assistant</h2>
                <p className="text-sm text-white/40 max-w-xs leading-relaxed">
                  Ask me about any stock, technical indicators, chart patterns, or trading strategies.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 w-full max-w-lg">
                {SUGGESTED_PROMPTS.slice(0, 6).map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => sendMessage(prompt)}
                    className="text-left text-xs p-3 rounded-xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.15] text-white/50 hover:text-white/80 transition-all duration-200 leading-relaxed"
                  >
                    <TrendingUp size={11} className="text-primary inline mr-1.5" />
                    {prompt}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <>
              {chatHistory.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input area */}
        <div className="pt-4 border-t border-white/[0.06]">
          <div className={cn(
            "flex gap-3 items-end p-3 rounded-2xl border transition-all duration-200",
            "bg-white/[0.04] border-white/[0.08] focus-within:border-primary/40 focus-within:bg-white/[0.06]"
          )}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about any stock, indicator, or pattern..."
              rows={1}
              className="flex-1 bg-transparent text-sm text-white placeholder-white/25 outline-none resize-none leading-relaxed max-h-32"
              style={{ minHeight: "24px" }}
              disabled={isLoading}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isLoading}
              className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200",
                input.trim() && !isLoading
                  ? "bg-primary hover:bg-primary-hover text-white"
                  : "bg-white/[0.06] text-white/20 cursor-not-allowed"
              )}
              style={input.trim() && !isLoading ? { boxShadow: "0 0 16px rgba(0,123,255,0.4)" } : {}}
            >
              <Send size={15} />
            </button>
          </div>
          <p className="text-[10px] text-white/20 text-center mt-2">
            Not financial advice · For educational purposes only
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
