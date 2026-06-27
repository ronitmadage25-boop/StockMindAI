"use client";

import { useEffect, useState } from "react";
import { Download, Check } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/utils";

interface PWAInstallButtonProps {
  compact?: boolean;
  className?: string;
}

export default function PWAInstallButton({ compact = false, className }: PWAInstallButtonProps) {
  const { deferredPrompt, setDeferredPrompt, pwaInstalled, setPwaInstalled } = useAppStore();
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setCanInstall(true);
    };

    window.addEventListener("beforeinstallprompt", handler);
    window.addEventListener("appinstalled", () => {
      setPwaInstalled(true);
      setCanInstall(false);
      setDeferredPrompt(null);
    });

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, [setDeferredPrompt, setPwaInstalled]);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    const prompt = deferredPrompt as { prompt: () => void; userChoice: Promise<{ outcome: string }> };
    prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === "accepted") {
      setPwaInstalled(true);
      setCanInstall(false);
      setDeferredPrompt(null);
    }
  };

  if (pwaInstalled) {
    return (
      <div
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-xl text-bullish/60",
          compact ? "justify-center" : "",
          className
        )}
      >
        <Check size={16} />
        {!compact && <span className="text-xs font-medium">App Installed</span>}
      </div>
    );
  }

  if (!canInstall) return null;

  return (
    <button
      onClick={handleInstall}
      className={cn(
        "flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 install-pulse",
        "bg-primary/10 border border-primary/30 text-blue-400 hover:bg-primary/20",
        compact ? "justify-center" : "",
        className
      )}
      title="Install StockMind AI"
    >
      <Download size={15} />
      {!compact && <span>Install App</span>}
    </button>
  );
}
