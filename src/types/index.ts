// Stock types
export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  peRatio: number;
  week52High: number;
  week52Low: number;
  sector: string;
  logo?: string;
  description?: string;
  exchange: string;
  currency: string;
}

export interface StockQuote {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  avgVolume: number;
  timestamp: number;
}

export interface CandleData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// Prediction types
export interface Prediction {
  symbol: string;
  direction: "bullish" | "bearish" | "neutral";
  confidence: number;
  targetPrice: number;
  currentPrice: number;
  timeframe: "1d" | "1w" | "1m";
  reasons: string[];
  technicalSignals: TechnicalSignal[];
  riskLevel: "low" | "medium" | "high";
  generatedAt: string;
}

export interface TechnicalSignal {
  indicator: string;
  value: string;
  signal: "bullish" | "bearish" | "neutral";
  description: string;
}

// Chart analysis types
export interface ChartAnalysis {
  trend: "bullish" | "bearish" | "sideways";
  confidence: number;
  patterns: ChartPattern[];
  candlesticks: CandlestickPattern[];
  support: number[];
  resistance: number[];
  recommendation: "long" | "short" | "hold" | "avoid";
  explanation: string;
  riskLevel: "low" | "medium" | "high";
}

export interface ChartPattern {
  name: string;
  type: "bullish" | "bearish" | "neutral";
  confidence: number;
  description: string;
}

export interface CandlestickPattern {
  name: string;
  type: "bullish" | "bearish" | "neutral";
  description: string;
}

// News types
export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: string;
  sentiment: "positive" | "neutral" | "negative";
  sentimentScore: number;
  ticker?: string;
  image?: string;
}

export interface NewsSentiment {
  overall: "positive" | "neutral" | "negative";
  score: number;
  positive: number;
  neutral: number;
  negative: number;
  articles: NewsArticle[];
  aiSummary: string;
}

// Technical indicators
export interface TechnicalIndicators {
  rsi: number;
  macd: { value: number; signal: number; histogram: number };
  ema20: number;
  ema50: number;
  ema200: number;
  sma20: number;
  sma50: number;
  bollingerBands: { upper: number; middle: number; lower: number };
  atr: number;
  vwap: number;
  stochRsi: { k: number; d: number };
  adx: number;
  cci: number;
  volume: number;
  avgVolume: number;
}

// Portfolio types
export interface PortfolioItem {
  id: string;
  symbol: string;
  name: string;
  quantity: number;
  avgBuyPrice: number;
  currentPrice: number;
  totalInvested: number;
  currentValue: number;
  profitLoss: number;
  profitLossPercent: number;
  allocation: number;
  logo?: string;
}

export interface Portfolio {
  totalInvested: number;
  currentValue: number;
  totalProfitLoss: number;
  totalProfitLossPercent: number;
  dailyChange: number;
  dailyChangePercent: number;
  items: PortfolioItem[];
}

// Market overview
export interface MarketIndex {
  name: string;
  symbol: string;
  value: number;
  change: number;
  changePercent: number;
}

export interface MarketOverview {
  indices: MarketIndex[];
  fearGreedIndex: number;
  fearGreedLabel: string;
  marketSentiment: "bullish" | "bearish" | "neutral";
  topGainers: Stock[];
  topLosers: Stock[];
  mostActive: Stock[];
}

// Chat types
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  isLoading?: boolean;
}

// User/Auth types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: "free" | "pro" | "enterprise";
  createdAt: string;
}

// Watchlist
export interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  logo?: string;
  addedAt: string;
}

// Saved reports
export interface SavedReport {
  id: string;
  symbol: string;
  type: "prediction" | "chart-analysis" | "technical";
  title: string;
  summary: string;
  data: Prediction | ChartAnalysis;
  createdAt: string;
}

// API response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
