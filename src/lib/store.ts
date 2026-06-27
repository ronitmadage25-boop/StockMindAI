import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WatchlistItem, PortfolioItem, ChatMessage, SavedReport } from "@/types";

interface AppState {
  // Theme
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;

  // Watchlist
  watchlist: WatchlistItem[];
  addToWatchlist: (item: WatchlistItem) => void;
  removeFromWatchlist: (symbol: string) => void;
  isInWatchlist: (symbol: string) => boolean;

  // Portfolio
  portfolioItems: PortfolioItem[];
  addPortfolioItem: (item: PortfolioItem) => void;
  removePortfolioItem: (id: string) => void;

  // Saved reports
  savedReports: SavedReport[];
  saveReport: (report: SavedReport) => void;
  deleteReport: (id: string) => void;

  // Chat
  chatHistory: ChatMessage[];
  addChatMessage: (msg: ChatMessage) => void;
  clearChat: () => void;

  // UI state
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;

  // PWA install
  deferredPrompt: unknown;
  setDeferredPrompt: (prompt: unknown) => void;
  pwaInstalled: boolean;
  setPwaInstalled: (v: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      setTheme: (theme) => set({ theme }),

      watchlist: [],
      addToWatchlist: (item) =>
        set((state) => ({
          watchlist: state.watchlist.some((w) => w.symbol === item.symbol)
            ? state.watchlist
            : [...state.watchlist, item],
        })),
      removeFromWatchlist: (symbol) =>
        set((state) => ({ watchlist: state.watchlist.filter((w) => w.symbol !== symbol) })),
      isInWatchlist: (symbol) => get().watchlist.some((w) => w.symbol === symbol),

      portfolioItems: [],
      addPortfolioItem: (item) =>
        set((state) => ({ portfolioItems: [...state.portfolioItems, item] })),
      removePortfolioItem: (id) =>
        set((state) => ({ portfolioItems: state.portfolioItems.filter((p) => p.id !== id) })),

      savedReports: [],
      saveReport: (report) =>
        set((state) => ({ savedReports: [report, ...state.savedReports] })),
      deleteReport: (id) =>
        set((state) => ({ savedReports: state.savedReports.filter((r) => r.id !== id) })),

      chatHistory: [],
      addChatMessage: (msg) =>
        set((state) => ({ chatHistory: [...state.chatHistory, msg] })),
      clearChat: () => set({ chatHistory: [] }),

      sidebarOpen: true,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      deferredPrompt: null,
      setDeferredPrompt: (prompt) => set({ deferredPrompt: prompt }),
      pwaInstalled: false,
      setPwaInstalled: (v) => set({ pwaInstalled: v }),
    }),
    {
      name: "stockmind-store",
      partialize: (state) => ({
        theme: state.theme,
        watchlist: state.watchlist,
        portfolioItems: state.portfolioItems,
        savedReports: state.savedReports,
        pwaInstalled: state.pwaInstalled,
      }),
    }
  )
);
