"use client";
import { useState } from "react";
import { Settings, User, Bell, Shield, Palette, Download, Trash2, ChevronRight } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PWAInstallButton from "@/components/pwa/PWAInstallButton";
import { useAppStore } from "@/lib/store";
import { cn } from "@/utils";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { theme, setTheme, clearChat } = useAppStore();
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);

  const sections = [
    {
      title: "Profile",
      icon: User,
      items: [
        { label: "Display Name", value: "Ronit Madage", type: "text" },
        { label: "Email", value: "ronit@example.com", type: "text" },
        { label: "Plan", value: "Pro", type: "badge" },
      ],
    },
    {
      title: "Notifications",
      icon: Bell,
      items: [
        { label: "Price Alerts", value: notifications, type: "toggle", onChange: setNotifications },
        { label: "Email Alerts", value: emailAlerts, type: "toggle", onChange: setEmailAlerts },
      ],
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
          <p className="text-sm text-white/40">Manage your account and preferences</p>
        </div>

        {/* PWA Install */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Download size={16} className="text-primary" />
            <h2 className="text-sm font-semibold text-white/60 uppercase tracking-widest">Install App</h2>
          </div>
          <p className="text-sm text-white/50 mb-4">Install StockMind AI as a native desktop or mobile app for the best experience.</p>
          <PWAInstallButton className="w-full justify-center py-3" />
        </div>

        {sections.map((section) => {
          const SectionIcon = section.icon;
          return (
            <div key={section.title} className="glass-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <SectionIcon size={16} className="text-primary" />
                <h2 className="text-sm font-semibold text-white/60 uppercase tracking-widest">{section.title}</h2>
              </div>
              <div className="space-y-1">
                {section.items.map((item: any) => (
                  <div key={item.label} className="flex items-center justify-between py-3 border-b border-white/[0.05] last:border-0">
                    <span className="text-sm text-white/70">{item.label}</span>
                    {item.type === "toggle" ? (
                      <button onClick={() => item.onChange(!item.value)} className={cn("w-10 h-5.5 rounded-full transition-all duration-200 relative", item.value ? "bg-primary" : "bg-white/[0.1]")} style={{ height: "22px" }}>
                        <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-200", item.value ? "left-5" : "left-0.5")} />
                      </button>
                    ) : item.type === "badge" ? (
                      <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-semibold">{item.value}</span>
                    ) : (
                      <span className="text-sm text-white/40">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Theme */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Palette size={16} className="text-primary" />
            <h2 className="text-sm font-semibold text-white/60 uppercase tracking-widest">Appearance</h2>
          </div>
          <div className="flex gap-3">
            {(["dark", "light"] as const).map((t) => (
              <button key={t} onClick={() => setTheme(t)} className={cn("flex-1 py-3 rounded-xl border text-sm font-medium capitalize transition-all duration-200", theme === t ? "border-primary bg-primary/10 text-white" : "border-white/[0.08] bg-white/[0.03] text-white/40 hover:text-white")}>
                {t} Mode
              </button>
            ))}
          </div>
        </div>

        {/* Danger zone */}
        <div className="glass-card p-5 border border-bearish/10">
          <div className="flex items-center gap-2 mb-4">
            <Shield size={16} className="text-bearish" />
            <h2 className="text-sm font-semibold text-bearish/60 uppercase tracking-widest">Danger Zone</h2>
          </div>
          <div className="space-y-2">
            <button onClick={() => { clearChat(); toast.success("Chat history cleared"); }} className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] transition-colors text-sm text-white/60 hover:text-white">
              Clear Chat History <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
