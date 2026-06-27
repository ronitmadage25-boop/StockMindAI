"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap } from "lucide-react";
import AnimatedBackground from "@/components/animations/AnimatedBackground";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    toast.success("Account created! Welcome to StockMind AI.");
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative">
      <AnimatedBackground />
      <div className="w-full max-w-sm relative z-10">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: "linear-gradient(135deg, #007BFF, #00D4FF)", boxShadow: "0 0 24px rgba(0,123,255,0.4)" }}>
            <Zap size={22} className="text-white" fill="white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Create account</h1>
          <p className="text-white/40 text-sm mt-1">Join StockMind AI free</p>
        </div>
        <div className="glass-card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {[{ key: "name", label: "Full Name", type: "text", placeholder: "Ronit Madage" }, { key: "email", label: "Email", type: "email", placeholder: "you@example.com" }, { key: "password", label: "Password", type: "password", placeholder: "••••••••" }].map(f => (
              <div key={f.key}>
                <label className="text-xs font-semibold text-white/40 uppercase tracking-widest block mb-1.5">{f.label}</label>
                <input type={f.type} value={form[f.key as keyof typeof form]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} className="input-field" required />
              </div>
            ))}
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 justify-center flex">
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>
        </div>
        <p className="text-center text-sm text-white/30 mt-4">
          Already have an account? <Link href="/auth/login" className="text-primary hover:text-accent transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
