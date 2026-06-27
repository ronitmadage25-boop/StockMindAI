import type {
  Stock,
  StockQuote,
  CandleData,
  Prediction,
  TechnicalIndicators,
  NewsSentiment,
  MarketOverview,
  ChartAnalysis,
  WatchlistItem,
  PortfolioItem,
  Portfolio,
} from "@/types";

// Mock stock data
export const MOCK_STOCKS: Stock[] = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 189.84,
    change: 2.45,
    changePercent: 1.31,
    volume: 54823100,
    marketCap: 2940000000000,
    peRatio: 31.2,
    week52High: 199.62,
    week52Low: 124.17,
    sector: "Technology",
    exchange: "NASDAQ",
    currency: "USD",
    description:
      "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.",
  },
  {
    symbol: "TSLA",
    name: "Tesla, Inc.",
    price: 248.42,
    change: -5.18,
    changePercent: -2.04,
    volume: 92483200,
    marketCap: 789000000000,
    peRatio: 78.4,
    week52High: 299.29,
    week52Low: 138.80,
    sector: "Automotive",
    exchange: "NASDAQ",
    currency: "USD",
    description: "Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles.",
  },
  {
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    price: 875.35,
    change: 18.72,
    changePercent: 2.19,
    volume: 38920000,
    marketCap: 2160000000000,
    peRatio: 65.3,
    week52High: 974.00,
    week52Low: 373.64,
    sector: "Technology",
    exchange: "NASDAQ",
    currency: "USD",
    description: "NVIDIA Corporation provides graphics, computing and networking solutions.",
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    price: 415.26,
    change: 3.81,
    changePercent: 0.93,
    volume: 18234000,
    marketCap: 3090000000000,
    peRatio: 38.7,
    week52High: 430.82,
    week52Low: 309.45,
    sector: "Technology",
    exchange: "NASDAQ",
    currency: "USD",
    description: "Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions.",
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    price: 176.33,
    change: 1.24,
    changePercent: 0.71,
    volume: 22451000,
    marketCap: 2210000000000,
    peRatio: 27.3,
    week52High: 193.31,
    week52Low: 121.46,
    sector: "Technology",
    exchange: "NASDAQ",
    currency: "USD",
    description: "Alphabet Inc. offers various products and platforms in the United States, Europe, and Asia.",
  },
  {
    symbol: "META",
    name: "Meta Platforms, Inc.",
    price: 505.84,
    change: 8.37,
    changePercent: 1.68,
    volume: 12983000,
    marketCap: 1290000000000,
    peRatio: 33.1,
    week52High: 531.49,
    week52Low: 274.38,
    sector: "Technology",
    exchange: "NASDAQ",
    currency: "USD",
    description: "Meta Platforms, Inc. develops products that enable people to connect and share.",
  },
  {
    symbol: "AMZN",
    name: "Amazon.com, Inc.",
    price: 185.07,
    change: 0.92,
    changePercent: 0.50,
    volume: 33812000,
    marketCap: 1930000000000,
    peRatio: 62.1,
    week52High: 201.20,
    week52Low: 101.26,
    sector: "Consumer Discretionary",
    exchange: "NASDAQ",
    currency: "USD",
    description: "Amazon.com, Inc. engages in the retail sale of consumer products and subscriptions.",
  },
  {
    symbol: "TCS.NS",
    name: "Tata Consultancy Services",
    price: 3842.50,
    change: 45.20,
    changePercent: 1.19,
    volume: 2831200,
    marketCap: 14020000000000,
    peRatio: 28.6,
    week52High: 4255.00,
    week52Low: 3056.05,
    sector: "Information Technology",
    exchange: "NSE",
    currency: "INR",
    description: "Tata Consultancy Services Limited provides IT services, consulting, and business solutions.",
  },
  {
    symbol: "RELIANCE.NS",
    name: "Reliance Industries",
    price: 2941.75,
    change: -12.30,
    changePercent: -0.42,
    volume: 5921000,
    marketCap: 19890000000000,
    peRatio: 24.1,
    week52High: 3217.90,
    week52Low: 2220.30,
    sector: "Energy",
    exchange: "NSE",
    currency: "INR",
    description: "Reliance Industries Limited operates in energy, petrochemicals, textiles, retail, and telecommunications.",
  },
  {
    symbol: "INFY.NS",
    name: "Infosys Limited",
    price: 1689.25,
    change: 22.85,
    changePercent: 1.37,
    volume: 4123000,
    marketCap: 7020000000000,
    peRatio: 25.4,
    week52High: 1953.90,
    week52Low: 1321.35,
    sector: "Information Technology",
    exchange: "NSE",
    currency: "INR",
    description: "Infosys Limited provides consulting, technology, outsourcing, and next-generation digital services.",
  },
];

export function searchStocks(query: string): Stock[] {
  if (!query) return MOCK_STOCKS.slice(0, 6);
  const q = query.toLowerCase();
  return MOCK_STOCKS.filter(
    (s) => s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)
  );
}

export function getStockBySymbol(symbol: string): Stock | null {
  return MOCK_STOCKS.find((s) => s.symbol === symbol) ?? null;
}

// Generate mock candle data
export function generateCandleData(days = 90): CandleData[] {
  const data: CandleData[] = [];
  let price = 150 + Math.random() * 100;
  const now = Date.now();

  for (let i = days; i >= 0; i--) {
    const open = price;
    const change = (Math.random() - 0.48) * price * 0.03;
    const close = open + change;
    const high = Math.max(open, close) + Math.random() * price * 0.015;
    const low = Math.min(open, close) - Math.random() * price * 0.015;
    const volume = Math.floor(20000000 + Math.random() * 80000000);

    data.push({
      time: now - i * 24 * 60 * 60 * 1000,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume,
    });

    price = close;
  }

  return data;
}

// Mock prediction
export function generatePrediction(symbol: string, timeframe: "1d" | "1w" | "1m"): Prediction {
  const directions = ["bullish", "bearish", "neutral"] as const;
  const stocks: Record<string, { bias: number; price: number }> = {
    AAPL: { bias: 0.7, price: 189.84 },
    TSLA: { bias: 0.45, price: 248.42 },
    NVDA: { bias: 0.8, price: 875.35 },
    MSFT: { bias: 0.72, price: 415.26 },
    GOOGL: { bias: 0.65, price: 176.33 },
    META: { bias: 0.68, price: 505.84 },
    AMZN: { bias: 0.62, price: 185.07 },
  };

  const stockInfo = stocks[symbol] || { bias: 0.55, price: 200 };
  const rand = Math.random();
  const direction =
    rand < stockInfo.bias ? "bullish" : rand < stockInfo.bias + 0.2 ? "neutral" : "bearish";
  const confidence = Math.floor(65 + Math.random() * 30);

  const multipliers = { "1d": 0.02, "1w": 0.06, "1m": 0.12 };
  const mult = multipliers[timeframe];
  const targetPrice =
    direction === "bullish"
      ? stockInfo.price * (1 + mult * (0.5 + Math.random()))
      : direction === "bearish"
      ? stockInfo.price * (1 - mult * (0.5 + Math.random()))
      : stockInfo.price * (1 + (Math.random() - 0.5) * 0.02);

  return {
    symbol,
    direction,
    confidence,
    targetPrice: parseFloat(targetPrice.toFixed(2)),
    currentPrice: stockInfo.price,
    timeframe,
    reasons: direction === "bullish"
      ? [
          `Price trading above 50-day EMA with strong momentum`,
          `RSI at ${Math.floor(55 + Math.random() * 20)} — healthy bullish zone`,
          `MACD histogram showing positive divergence`,
          `Volume ${Math.floor(10 + Math.random() * 40)}% above 20-day average`,
          `Positive news sentiment across ${Math.floor(70 + Math.random() * 25)}% of recent articles`,
        ]
      : direction === "bearish"
      ? [
          `Price failed to reclaim key resistance at ${(stockInfo.price * 1.05).toFixed(2)}`,
          `RSI overbought at ${Math.floor(70 + Math.random() * 15)} — potential reversal`,
          `Bearish MACD crossover forming`,
          `Declining volume on recent up-days`,
          `Negative sentiment spike in last 48 hours`,
        ]
      : [
          `Price consolidating in tight range — awaiting catalyst`,
          `RSI neutral at ${Math.floor(45 + Math.random() * 10)}`,
          `MACD near zero line — indecisive`,
          `Mixed news sentiment`,
          `Watch for breakout above ${(stockInfo.price * 1.03).toFixed(2)} or breakdown below ${(stockInfo.price * 0.97).toFixed(2)}`,
        ],
    technicalSignals: [
      { indicator: "RSI (14)", value: `${Math.floor(45 + Math.random() * 35)}`, signal: direction === "bullish" ? "bullish" : direction === "bearish" ? "bearish" : "neutral", description: "Relative Strength Index" },
      { indicator: "MACD", value: direction === "bullish" ? "Bullish Cross" : "Bearish Cross", signal: direction === "bullish" ? "bullish" : "bearish", description: "Moving Average Convergence Divergence" },
      { indicator: "EMA 50", value: direction === "bullish" ? "Price Above" : "Price Below", signal: direction === "bullish" ? "bullish" : "bearish", description: "50-day Exponential Moving Average" },
      { indicator: "Bollinger Bands", value: direction === "bullish" ? "Lower Band Touch" : "Upper Band Touch", signal: direction === "bullish" ? "bullish" : "bearish", description: "Price volatility bands" },
      { indicator: "Volume", value: `${Math.floor(90 + Math.random() * 60)}% of avg`, signal: Math.random() > 0.4 ? "bullish" : "neutral", description: "Trading volume analysis" },
    ],
    riskLevel: confidence > 85 ? "low" : confidence > 70 ? "medium" : "high",
    generatedAt: new Date().toISOString(),
  };
}

// Mock technical indicators
export function generateTechnicalIndicators(price: number): TechnicalIndicators {
  return {
    rsi: parseFloat((45 + Math.random() * 40).toFixed(1)),
    macd: {
      value: parseFloat(((-2 + Math.random() * 4)).toFixed(3)),
      signal: parseFloat(((-1.5 + Math.random() * 3)).toFixed(3)),
      histogram: parseFloat(((-0.5 + Math.random() * 1)).toFixed(3)),
    },
    ema20: parseFloat((price * (0.97 + Math.random() * 0.06)).toFixed(2)),
    ema50: parseFloat((price * (0.94 + Math.random() * 0.12)).toFixed(2)),
    ema200: parseFloat((price * (0.85 + Math.random() * 0.3)).toFixed(2)),
    sma20: parseFloat((price * (0.97 + Math.random() * 0.06)).toFixed(2)),
    sma50: parseFloat((price * (0.93 + Math.random() * 0.14)).toFixed(2)),
    bollingerBands: {
      upper: parseFloat((price * 1.05).toFixed(2)),
      middle: parseFloat((price * 1.0).toFixed(2)),
      lower: parseFloat((price * 0.95).toFixed(2)),
    },
    atr: parseFloat((price * 0.02).toFixed(2)),
    vwap: parseFloat((price * (0.99 + Math.random() * 0.02)).toFixed(2)),
    stochRsi: {
      k: parseFloat((Math.random() * 100).toFixed(1)),
      d: parseFloat((Math.random() * 100).toFixed(1)),
    },
    adx: parseFloat((15 + Math.random() * 50).toFixed(1)),
    cci: parseFloat((-150 + Math.random() * 300).toFixed(1)),
    volume: Math.floor(20000000 + Math.random() * 80000000),
    avgVolume: Math.floor(25000000 + Math.random() * 40000000),
  };
}

// Mock news sentiment
export function generateNewsSentiment(symbol: string): NewsSentiment {
  const articles = [
    {
      id: "1",
      title: `${symbol} Reports Strong Q4 Earnings, Beats Analyst Estimates by 8%`,
      summary: "The company reported better-than-expected quarterly results, with revenue growth of 12% year-over-year driven by strong product demand.",
      url: "#",
      source: "Bloomberg",
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      sentiment: "positive" as const,
      sentimentScore: 0.82,
      ticker: symbol,
    },
    {
      id: "2",
      title: `Analysts Upgrade ${symbol} to 'Overweight' with $220 Price Target`,
      summary: "Wall Street analysts raised their price target citing improving margins and strong free cash flow generation.",
      url: "#",
      source: "Reuters",
      publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      sentiment: "positive" as const,
      sentimentScore: 0.75,
      ticker: symbol,
    },
    {
      id: "3",
      title: `${symbol} Faces Regulatory Scrutiny in European Markets`,
      summary: "EU regulators announced an investigation into the company's market practices, potentially impacting revenue from the region.",
      url: "#",
      source: "Financial Times",
      publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      sentiment: "negative" as const,
      sentimentScore: -0.45,
      ticker: symbol,
    },
    {
      id: "4",
      title: `${symbol} Announces New AI Partnership — Market Reacts Positively`,
      summary: "The company unveiled a strategic partnership with a leading AI firm to integrate advanced machine learning into its product lineup.",
      url: "#",
      source: "TechCrunch",
      publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      sentiment: "positive" as const,
      sentimentScore: 0.91,
      ticker: symbol,
    },
    {
      id: "5",
      title: `Macro Headwinds Could Impact ${symbol} in H2 2024`,
      summary: "Economists warn that rising interest rates and potential slowdown in consumer spending could weigh on growth stocks.",
      url: "#",
      source: "Wall Street Journal",
      publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
      sentiment: "neutral" as const,
      sentimentScore: -0.12,
      ticker: symbol,
    },
  ];

  return {
    overall: "positive",
    score: 0.68,
    positive: 60,
    neutral: 20,
    negative: 20,
    articles,
    aiSummary: `Overall sentiment for ${symbol} is bullish. Recent earnings beat, analyst upgrades, and an AI partnership are driving positive momentum. Regulatory concerns in Europe and macro headwinds remain risks to monitor but are currently outweighed by positive catalysts. Institutional confidence appears high with multiple price target increases in the past week.`,
  };
}

// Mock market overview
export function getMarketOverview(): MarketOverview {
  return {
    indices: [
      { name: "S&P 500", symbol: "SPX", value: 5234.18, change: 23.45, changePercent: 0.45 },
      { name: "NASDAQ", symbol: "COMP", value: 16384.47, change: -45.12, changePercent: -0.27 },
      { name: "Dow Jones", symbol: "DJI", value: 38996.39, change: 78.33, changePercent: 0.20 },
      { name: "NIFTY 50", symbol: "NIFTY", value: 22483.35, change: 112.70, changePercent: 0.50 },
      { name: "SENSEX", symbol: "SENSEX", value: 73667.96, change: 354.65, changePercent: 0.48 },
      { name: "Russell 2000", symbol: "RUT", value: 2048.26, change: -12.39, changePercent: -0.60 },
    ],
    fearGreedIndex: 68,
    fearGreedLabel: "Greed",
    marketSentiment: "bullish",
    topGainers: MOCK_STOCKS.filter((s) => s.changePercent > 0).slice(0, 5),
    topLosers: MOCK_STOCKS.filter((s) => s.changePercent < 0).slice(0, 5),
    mostActive: MOCK_STOCKS.slice(0, 5),
  };
}

// Mock chart analysis
export function generateChartAnalysis(): ChartAnalysis {
  return {
    trend: "bullish",
    confidence: 87,
    patterns: [
      { name: "Bull Flag", type: "bullish", confidence: 91, description: "Price consolidating after strong upward move, ready for continuation breakout." },
      { name: "Ascending Triangle", type: "bullish", confidence: 78, description: "Series of higher lows with horizontal resistance — classic bullish consolidation." },
    ],
    candlesticks: [
      { name: "Bullish Engulfing", type: "bullish", description: "Large green candle completely engulfs prior red candle — strong reversal signal." },
      { name: "Morning Star", type: "bullish", description: "Three-candle bullish reversal pattern detected near support level." },
    ],
    support: [315.50, 308.20, 298.75],
    resistance: [338.00, 345.50, 352.80],
    recommendation: "long",
    explanation: `The uploaded chart shows a strong bullish structure with multiple confirming signals. Price is making higher highs and higher lows, a textbook uptrend definition. A Bull Flag pattern has formed after the recent breakout, suggesting the rally is likely to continue. Volume confirms the move — increasing on up-days and declining on pullbacks. The Ascending Triangle near resistance at 338 is a classic pre-breakout formation. RSI shows healthy momentum without being overbought. Entry near current levels with a stop below 308 and first target at 345 offers a favorable risk-reward of approximately 1:2.5.`,
    riskLevel: "medium",
  };
}

// Mock watchlist
export const MOCK_WATCHLIST: WatchlistItem[] = [
  { symbol: "AAPL", name: "Apple Inc.", price: 189.84, change: 2.45, changePercent: 1.31, addedAt: new Date().toISOString() },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: 875.35, change: 18.72, changePercent: 2.19, addedAt: new Date().toISOString() },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 415.26, change: 3.81, changePercent: 0.93, addedAt: new Date().toISOString() },
  { symbol: "TSLA", name: "Tesla Inc.", price: 248.42, change: -5.18, changePercent: -2.04, addedAt: new Date().toISOString() },
  { symbol: "META", name: "Meta Platforms", price: 505.84, change: 8.37, changePercent: 1.68, addedAt: new Date().toISOString() },
];

// Mock portfolio
export function generatePortfolio(): Portfolio {
  const items: PortfolioItem[] = [
    { id: "1", symbol: "AAPL", name: "Apple Inc.", quantity: 50, avgBuyPrice: 165.20, currentPrice: 189.84, totalInvested: 8260, currentValue: 9492, profitLoss: 1232, profitLossPercent: 14.91, allocation: 28.5 },
    { id: "2", symbol: "NVDA", name: "NVIDIA Corp.", quantity: 10, avgBuyPrice: 620.50, currentPrice: 875.35, totalInvested: 6205, currentValue: 8753.50, profitLoss: 2548.50, profitLossPercent: 41.07, allocation: 26.3 },
    { id: "3", symbol: "MSFT", name: "Microsoft Corp.", quantity: 20, avgBuyPrice: 380.00, currentPrice: 415.26, totalInvested: 7600, currentValue: 8305.20, profitLoss: 705.20, profitLossPercent: 9.28, allocation: 24.9 },
    { id: "4", symbol: "TSLA", name: "Tesla Inc.", quantity: 25, avgBuyPrice: 265.00, currentPrice: 248.42, totalInvested: 6625, currentValue: 6210.50, profitLoss: -414.50, profitLossPercent: -6.26, allocation: 18.6 },
    { id: "5", symbol: "META", name: "Meta Platforms", quantity: 5, avgBuyPrice: 460.00, currentPrice: 505.84, totalInvested: 2300, currentValue: 2529.20, profitLoss: 229.20, profitLossPercent: 9.97, allocation: 7.6 },
  ];

  const totalInvested = items.reduce((s, i) => s + i.totalInvested, 0);
  const currentValue = items.reduce((s, i) => s + i.currentValue, 0);

  return {
    totalInvested,
    currentValue,
    totalProfitLoss: currentValue - totalInvested,
    totalProfitLossPercent: ((currentValue - totalInvested) / totalInvested) * 100,
    dailyChange: 285.42,
    dailyChangePercent: 0.82,
    items,
  };
}

// Format helpers
export function formatCurrency(value: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatLargeNumber(value: number): string {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  if (value >= 1e3) return `$${(value / 1e3).toFixed(2)}K`;
  return `$${value}`;
}

export function formatVolume(value: number): string {
  if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(2)}K`;
  return `${value}`;
}
