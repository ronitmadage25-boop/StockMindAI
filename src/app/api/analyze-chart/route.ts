import { NextRequest, NextResponse } from "next/server";
import { generateChartAnalysis } from "@/services/mockData";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get("image") as File | null;

    if (!image) return NextResponse.json({ error: "No image provided" }, { status: 400 });

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (apiKey) {
      const buffer = await image.arrayBuffer();
      const base64 = Buffer.from(buffer).toString("base64");
      const mediaType = (image.type || "image/jpeg") as "image/jpeg" | "image/png" | "image/webp";

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1500,
          messages: [{
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: mediaType, data: base64 } },
              { type: "text", text: `Analyze this stock chart image as an expert technical analyst. Return a JSON object with this exact structure:
{
  "trend": "bullish" | "bearish" | "sideways",
  "confidence": number (0-100),
  "patterns": [{ "name": string, "type": "bullish"|"bearish"|"neutral", "confidence": number, "description": string }],
  "candlesticks": [{ "name": string, "type": "bullish"|"bearish"|"neutral", "description": string }],
  "support": [number, number],
  "resistance": [number, number],
  "recommendation": "long" | "short" | "hold" | "avoid",
  "explanation": string (2-3 sentences explaining the analysis),
  "riskLevel": "low" | "medium" | "high"
}
Return ONLY the JSON, no other text.` }
            ]
          }]
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.content?.[0]?.text || "";
        try {
          const clean = text.replace(/```json|```/g, "").trim();
          const analysis = JSON.parse(clean);
          return NextResponse.json({ analysis, explanation: analysis.explanation });
        } catch { /* fall through to mock */ }
      }
    }

    // Fallback mock
    const analysis = generateChartAnalysis();
    return NextResponse.json({ analysis, explanation: analysis.explanation });
  } catch {
    const analysis = generateChartAnalysis();
    return NextResponse.json({ analysis, explanation: analysis.explanation });
  }
}
