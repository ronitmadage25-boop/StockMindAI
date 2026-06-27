"use client";

import { Bell, User, Menu } from "lucide-react";
import { useAppStore } from "@/lib/store";
import StockSearch from "@/components/stock/StockSearch";
import Link from "next/link";

export default function TopNav() {
  const { setSidebarOpen, sidebarOpen } = useAppStore();

  return (
    <header className="h-14 border-b border-white/[0.06] flex items-center gap-4 px-4 sticky top-0 z-30 backdrop-blur-xl"
      style={{ background: "rgba(5,7,11,0.85)" }}>
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="text-white/40 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/[0.05] lg:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-lg">
        <StockSearch />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Notifications */}
        <button className="relative p-2 rounded-xl text-white/40 hover:text-white hover:bg-white/[0.06] transition-all duration-200">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />
        </button>

        {/* Profile */}
        <Link
          href="/settings"
          className="flex items-center gap-2.5 pl-1 pr-3 py-1.5 rounded-xl hover:bg-white/[0.06] transition-all duration-200 border border-transparent hover:border-white/[0.08]"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <User size={14} className="text-white" />
          </div>
          <div className="hidden sm:block">
            <div className="text-xs font-semibold text-white leading-none">Ronit M.</div>
            <div className="text-[10px] text-white/30 mt-0.5">Pro Plan</div>
          </div>
        </Link>
      </div>
    </header>
  );
}
