"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, Users2, CalendarDays, BarChart3, Package2 } from "lucide-react";

const sections = [
  { slug: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { slug: "programs", label: "Programs", icon: Package2 },
  { slug: "clients", label: "Clients", icon: Users2 },
  { slug: "schedule", label: "Schedule", icon: CalendarDays },
  { slug: "reports", label: "Reports", icon: BarChart3 },
];

export default function AdminSidebar({ active }: { active: string }) {
  const router = useRouter();

  const handleSignOut = () => {
    window.localStorage.removeItem("retro-admin");
    router.push("/admin");
  };

  return (
    <aside className="sticky top-6 hidden h-fit w-full max-w-[280px] rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl xl:block">
      <div className="mb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">RetroWave Admin</p>
        <h2 className="text-2xl font-semibold">Control Center</h2>
        <p className="text-sm text-slate-400">Переключай разделы и обновляй данные без перезагрузки.</p>
      </div>
      <div className="space-y-3">
        {sections.map(({ slug, label, icon: Icon }) => (
          <Link
            key={slug}
            href={`/admin/${slug}`}
            className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
              active === slug
                ? "bg-fuchsia-500/20 text-white shadow-[0_10px_30px_rgba(255,0,255,0.18)]"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </div>
      <button
        type="button"
        onClick={handleSignOut}
        className="mt-8 inline-flex w-full items-center justify-center rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-3 text-sm font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/20"
      >
        Sign out
      </button>
    </aside>
  );
}
