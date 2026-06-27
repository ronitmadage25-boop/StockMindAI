"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  TrendingUp,
  Upload,
  Brain,
  Newspaper,
  Briefcase,
  BookmarkCheck,
  MessageSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  Info,
  Tag,
} from "lucide-react";
import { cn } from "@/utils";
import { useAppStore } from "@/lib/store";
import PWAInstallButton from "@/components/pwa/PWAInstallButton";

const NAV_ITEMS = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/stock", icon: TrendingUp, label: "Stock Analysis" },
  { href: "/chart-upload", icon: Upload, label: "Chart Upload" },
  { href: "/prediction", icon: Brain, label: "AI Prediction" },
  { href: "/news", icon: Newspaper, label: "News & Sentiment" },
  { href: "/portfolio", icon: Briefcase, label: "Portfolio" },
  { href: "/reports", icon: BookmarkCheck, label: "Saved Reports" },
  { href: "/chat", icon: MessageSquare, label: "AI Chat" },
];

const BOTTOM_NAV = [
  { href: "/about", icon: Info, label: "About AI" },
  { href: "/pricing", icon: Tag, label: "Pricing" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useAppStore();

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 240 : 72 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed left-0 top-0 h-screen z-40 flex flex-col border-r border-white/[0.06] overflow-hidden"
      style={{ background: "#080B12" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/[0.06]">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, #007BFF, #00D4FF)",
            boxShadow: "0 0 20px rgba(0,123,255,0.4)",
          }}
        >
          <Zap size={18} className="text-white" fill="white" />
        </div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="overflow-hidden"
            >
              <span className="font-bold text-white text-sm tracking-tight whitespace-nowrap">
                StockMind AI
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto overflow-x-hidden">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "?");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={!sidebarOpen ? item.label : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                active
                  ? "bg-primary/10 text-blue-400 border border-primary/20"
                  : "text-white/40 hover:text-white hover:bg-white/[0.05]"
              )}
            >
              <Icon
                size={18}
                className={cn("flex-shrink-0", active ? "text-blue-400" : "")}
              />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -6 }}
                    transition={{ duration: 0.12 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {active && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-r"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="px-3 pb-4 space-y-1 border-t border-white/[0.06] pt-4">
        {/* PWA install */}
        <div className="mb-2">
          <PWAInstallButton compact={!sidebarOpen} />
        </div>

        {BOTTOM_NAV.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={!sidebarOpen ? item.label : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                active
                  ? "bg-primary/10 text-blue-400 border border-primary/20"
                  : "text-white/40 hover:text-white hover:bg-white/[0.05]"
              )}
            >
              <Icon size={18} className="flex-shrink-0" />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -6 }}
                    transition={{ duration: 0.12 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}

        {/* Collapse button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-white/30 hover:text-white hover:bg-white/[0.05] w-full"
        >
          {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          {sidebarOpen && <span className="text-sm font-medium">Collapse</span>}
        </button>
      </div>
    </motion.aside>
  );
}
