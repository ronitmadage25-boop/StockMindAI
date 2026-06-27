# StockMind AI 🚀

> AI-Powered Stock Intelligence Platform — Next.js 14 + TypeScript + Tailwind + Framer Motion

![StockMind AI](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss)

## Features

- 🤖 **AI Predictions** — Bullish/Bearish/Neutral with confidence scores
- 📊 **Chart Upload** — Upload any chart, get instant AI pattern detection
- 📈 **Technical Indicators** — RSI, MACD, EMA, Bollinger Bands, VWAP, ADX, CCI & more
- 📰 **News Sentiment** — AI-powered news analysis and scoring
- 💼 **Portfolio Tracker** — Track P&L, allocation, performance
- 💬 **AI Chat** — Ask anything about stocks and trading
- 📱 **PWA** — Install as native desktop/mobile app
- 🌑 **Premium Dark UI** — Glassmorphism, animations, glow effects

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy env file
cp .env.example .env.local

# 3. Add your Anthropic API key to .env.local
# ANTHROPIC_API_KEY=sk-ant-...

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion + GSAP |
| Charts | ApexCharts |
| State | Zustand |
| Database | PostgreSQL + Prisma |
| AI | Anthropic Claude API |
| PWA | next-pwa |
| Deploy | Docker / Vercel |

## Folder Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── dashboard/    # Main dashboard
│   ├── stock/        # Stock analysis
│   ├── chart-upload/ # AI chart analysis
│   ├── prediction/   # AI predictions
│   ├── news/         # News sentiment
│   ├── portfolio/    # Portfolio tracker
│   ├── chat/         # AI chat
│   ├── reports/      # Saved reports
│   ├── settings/     # Settings
│   └── api/          # API routes
├── components/       # Reusable components
├── services/         # Mock data & API services
├── lib/              # Zustand store
├── types/            # TypeScript types
└── utils/            # Utility functions
```

## Database Setup (Optional)

```bash
# Run PostgreSQL with Docker
docker-compose up -d db

# Apply migrations
npm run prisma:migrate

# Open Prisma Studio
npm run prisma:studio
```

## Deploy

```bash
# Docker
docker-compose up --build

# Vercel
vercel --prod
```

## Notes

- Works fully with **mock data** — no API keys needed to run
- Add `ANTHROPIC_API_KEY` to enable real AI chat and chart analysis
- Add stock API keys (Alpha Vantage, Finnhub) for live market data

---
Built with ❤️ by Ronit Madage
