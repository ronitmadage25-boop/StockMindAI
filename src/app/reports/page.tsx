"use client";
import { motion } from "framer-motion";
import { BookmarkCheck, Brain, BarChart2, Trash2 } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAppStore } from "@/lib/store";
import { cn } from "@/utils";
import toast from "react-hot-toast";

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function ReportsPage() {
  const { savedReports, deleteReport } = useAppStore();

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Saved Reports</h1>
          <p className="text-sm text-white/40">{savedReports.length} saved {savedReports.length === 1 ? "analysis" : "analyses"}</p>
        </div>
        {savedReports.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <BookmarkCheck size={48} className="text-white/10 mx-auto mb-4" />
            <div className="text-white/40 text-lg mb-2">No saved reports yet</div>
            <p className="text-white/20 text-sm">Save AI predictions and chart analyses to access them here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {savedReports.map((report, i) => (
              <motion.div key={report.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card-hover p-5 flex items-start gap-4">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", report.type === "prediction" ? "bg-primary/10 border border-primary/20" : "bg-accent/10 border border-accent/20")}>
                  {report.type === "prediction" ? <Brain size={18} className="text-primary" /> : <BarChart2 size={18} className="text-accent" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-white">{report.symbol}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/[0.06] text-white/40 capitalize">{report.type.replace("-", " ")}</span>
                  </div>
                  <div className="text-sm text-white/60 mb-1">{report.title}</div>
                  <div className="text-xs text-white/30">{report.summary} · {formatDate(report.createdAt)}</div>
                </div>
                <button onClick={() => { deleteReport(report.id); toast.success("Report deleted"); }} className="text-white/20 hover:text-bearish transition-colors p-1">
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
