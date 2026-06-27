"use client";
import { Check, Zap } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Link from "next/link";
import { cn } from "@/utils";

const PLANS = [
  { name: "Free", price: "$0", period: "forever", color: "#6B7280", features: ["5 AI analyses/month","Basic technical indicators","News sentiment","1 watchlist","Market overview"], cta: "Get Started", href: "/dashboard" },
  { name: "Pro", price: "$29", period: "/month", color: "#007BFF", features: ["Unlimited AI analyses","Chart upload & pattern detection","All 11 technical indicators","AI chat (unlimited)","Portfolio tracker","Saved reports","Priority support","PWA offline access"], cta: "Start Free Trial", href: "/dashboard", highlight: true },
  { name: "Enterprise", price: "Custom", period: "/month", color: "#00D4FF", features: ["Everything in Pro","API access","Team workspaces","Custom AI model tuning","Dedicated account manager","SLA guarantee","Custom integrations","White-label option"], cta: "Contact Sales", href: "/about" },
];

export default function PricingPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center py-6">
          <h1 className="text-3xl font-bold text-white mb-3">Simple, transparent pricing</h1>
          <p className="text-white/40">Start free. Upgrade when ready. Cancel anytime.</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {PLANS.map((plan) => (
            <div key={plan.name} className={cn("rounded-2xl p-6 border transition-all duration-200", plan.highlight ? "border-primary/40 bg-primary/5" : "border-white/[0.08] bg-white/[0.02]")} style={plan.highlight ? { boxShadow: "0 0 40px rgba(0,123,255,0.12)" } : {}}>
              {plan.highlight && <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-3 bg-primary/10 inline-block px-2 py-1 rounded-full">Most Popular</div>}
              <div className="text-sm font-semibold mb-1" style={{ color: plan.color }}>{plan.name}</div>
              <div className="flex items-end gap-1 mb-1">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-white/30 text-sm mb-1">{plan.period}</span>
              </div>
              <ul className="space-y-2.5 my-6">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/60">
                    <Check size={13} className="text-bullish flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <Link href={plan.href} className={cn("block text-center py-3 rounded-xl text-sm font-semibold transition-all duration-200", plan.highlight ? "bg-primary hover:bg-primary-hover text-white" : "bg-white/[0.06] hover:bg-white/[0.1] text-white/80")}>
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
