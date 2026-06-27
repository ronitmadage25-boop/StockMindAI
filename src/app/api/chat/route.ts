import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ content: getFallbackResponse(messages[messages.length - 1]?.content || "") });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1024,
        system: `You are StockMind AI, an expert financial analyst and trading coach. You help traders and investors understand stocks, technical analysis, chart patterns, and market concepts. Be concise, educational, and always remind users this is not financial advice. Use clear language with bullet points when helpful.`,
        messages: messages.slice(-10),
      }),
    });

    if (!response.ok) throw new Error("API error");
    const data = await response.json();
    const content = data.content?.[0]?.text || "I couldn't process that. Please try again.";
    return NextResponse.json({ content });
  } catch {
    return NextResponse.json({ content: "AI service temporarily unavailable. Please try again shortly." });
  }
}

function getFallbackResponse(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("macd")) return "MACD (Moving Average Convergence Divergence) shows momentum by comparing two EMAs. A bullish signal occurs when the MACD line crosses above the signal line. The histogram shows strength of the trend.";
  if (q.includes("rsi")) return "RSI measures price momentum on a 0-100 scale. Above 70 = overbought (potential reversal). Below 30 = oversold (potential bounce). RSI between 40-60 usually indicates a healthy trend.";
  if (q.includes("bollinger")) return "Bollinger Bands show price volatility. The bands expand during high volatility and contract during low volatility. Price touching the lower band may indicate oversold conditions; touching the upper band may indicate overbought.";
  if (q.includes("ema") || q.includes("moving average")) return "EMAs (Exponential Moving Averages) give more weight to recent prices. The 20 EMA tracks short-term trends, 50 EMA medium-term, 200 EMA long-term. Price above the 200 EMA is generally bullish.";
  if (q.includes("support") || q.includes("resistance")) return "Support is a price level where buying interest is strong enough to prevent further decline. Resistance is where selling pressure prevents further rise. Once broken, support becomes resistance and vice versa.";
  return `Great question about "${query}". As your AI trading assistant, I analyze technical indicators, chart patterns, and market trends. Connect the Anthropic API key in your .env file for full AI responses. Key indicators to watch: RSI, MACD, EMA crossovers, and volume confirmation.`;
}
