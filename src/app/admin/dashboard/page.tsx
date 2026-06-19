"use client";

import AdminSidebar from "@/components/AdminSidebar";
import Link from "next/link";
import { Activity, Sparkles, Clock3, Users2, ChartBar } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen px-6 pb-16 pt-24 sm:px-8 xl:px-10">
      <div className="mx-auto grid max-w-[1480px] gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar active="dashboard" />
        <main className="space-y-8">
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:justify-between sm:gap-0">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Dashboard</p>
                <h1 className="mt-3 text-4xl font-semibold text-white">Synthwave control panel</h1>
                <p className="mt-4 max-w-2xl text-slate-300">Центральное место для управления клиентами, программами и расписанием в стиле 80-х.</p>
              </div>
              <div className="inline-flex items-center gap-3 rounded-full bg-fuchsia-500/10 px-5 py-3 text-sm text-fuchsia-100 shadow-[0_20px_60px_rgba(255,0,255,0.15)]">
                <Sparkles className="h-4 w-4" />
                Real-time state updates
              </div>
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Programs", value: "3", icon: Activity },
              { label: "Clients", value: "3", icon: Users2 },
              { label: "Schedule", value: "3", icon: Clock3 },
              { label: "Reports", value: "3", icon: ChartBar },
            ].map((item) => (
              <div key={item.label} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.25)] transition hover:-translate-y-1 hover:border-cyan-400/30">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">{item.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
                  </div>
                  <item.icon className="h-7 w-7 text-cyan-300" />
                </div>
              </div>
            ))}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Engagement</p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">Live metrics</h2>
                </div>
                <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200">updated</span>
              </div>
              <div className="mt-8 space-y-5">
                <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-black/40 p-5">
                  <p className="text-sm text-slate-300">Average session</p>
                  <p className="text-xl font-semibold text-white">37 min</p>
                </div>
                <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-black/40 p-5">
                  <p className="text-sm text-slate-300">Retention uplift</p>
                  <p className="text-xl font-semibold text-white">+8%</p>
                </div>
                <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-black/40 p-5">
                  <p className="text-sm text-slate-300">New signups</p>
                  <p className="text-xl font-semibold text-white">236</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Quick links</p>
              <div className="mt-6 space-y-4">
                {[
                  { label: "Edit programs", href: "/admin/programs" },
                  { label: "Review clients", href: "/admin/clients" },
                  { label: "Update schedule", href: "/admin/schedule" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-3xl border border-white/10 bg-black/30 px-5 py-4 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/5"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
