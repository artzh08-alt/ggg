"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ArrowRight } from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage.getItem("retro-admin") === "true") {
      router.replace("/admin/dashboard");
    }
  }, [router]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email === "admin@retrowave.io" && password === "wave2026") {
      window.localStorage.setItem("retro-admin", "true");
      router.push("/admin/dashboard");
      return;
    }
    setError("Неверный логин или пароль. Используйте admin@retrowave.io / wave2026.");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(115,15,255,.22),_transparent_16%),radial-gradient(circle_at_bottom_right,_rgba(14,198,255,.12),_transparent_18%),#02030a] text-slate-100">
      <PublicNavbar />
      <main className="mx-auto flex min-h-[calc(100vh-96px)] max-w-5xl items-center justify-center px-6 py-16 sm:px-8">
        <div className="w-full rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-12">
          <div className="mb-8 space-y-4 sm:mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Admin login</p>
            <h1 className="text-4xl font-semibold text-white">Enter the neon command deck.</h1>
            <p className="max-w-2xl text-slate-400">Симуляция авторизации для доступа к встроенной админ-панели RetroWave.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <label className="block text-sm text-slate-200">
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/95 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                placeholder="admin@retrowave.io"
              />
            </label>
            <label className="block text-sm text-slate-200">
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/95 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                placeholder="wave2026"
              />
            </label>
            {error && <p className="text-sm text-rose-300">{error}</p>}
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400"
            >
              Sign in
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          <div className="mt-10 rounded-3xl border border-white/5 bg-slate-950/80 p-5 text-sm text-slate-400">
            <div className="flex items-center gap-2 text-cyan-200">
              <Lock className="h-4 w-4" />
              <span>Demo credentials</span>
            </div>
            <p className="mt-3">Email: <span className="text-slate-100">admin@retrowave.io</span></p>
            <p>Password: <span className="text-slate-100">wave2026</span></p>
          </div>
        </div>
      </main>
    </div>
  );
}
