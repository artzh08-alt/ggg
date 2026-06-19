import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RetroWave Admin",
  description: "Admin panel for RetroWave fitness tracker.",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <section className="min-h-screen bg-[#03020b] text-slate-100">{children}</section>;
}
