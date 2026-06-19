"use client";

import Link from "next/link";
import { Moon } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "/workouts", label: "Workouts" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function PublicNavbar() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return window.localStorage.getItem("retro-theme") || "retro";
    }
    return "retro";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.dataset.theme = theme;
    }
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "retro" ? "vapor" : "retro";
    setTheme(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("retro-theme", next);
      document.documentElement.dataset.theme = next;
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 text-sm text-slate-200 sm:px-8">
        <Link href="/" className="group flex items-center gap-3 font-semibold tracking-[0.2em] text-cyan-200 transition-all hover:text-fuchsia-300">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-fuchsia-500/20 text-sm text-fuchsia-100 shadow-[0_0_20px_rgba(255,0,255,0.25)] ring-1 ring-fuchsia-300/20">
            RW
          </span>
          RetroWave
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-cyan-200">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-slate-100 transition hover:border-cyan-400/50 hover:bg-white/10"
          >
            <Moon className="h-4 w-4" />
            {theme === "retro" ? "Vapor" : "Retro"}
          </button>
          <Link
            href="/admin"
            className="inline-flex h-11 items-center justify-center rounded-full bg-fuchsia-500 px-5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(255,0,255,0.25)] transition hover:bg-fuchsia-400"
          >
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
