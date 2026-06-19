"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";

const workouts = [
  {
    title: "Neon Spin Cycle",
    type: "Cardio",
    length: "30 min",
    description: "A high-intensity spin session fueled by synthwave beats.",
  },
  {
    title: "Retro Strength",
    type: "Strength",
    length: "45 min",
    description: "Classic lift circuits with futuristic pacing and recovery cues.",
  },
  {
    title: "Glow Recovery",
    type: "Mobility",
    length: "20 min",
    description: "Stretch and recharge with soft neon flow exercises.",
  },
  {
    title: "Pulse HIIT",
    type: "HIIT",
    length: "25 min",
    description: "Explosive intervals and cooldown pacing for peak results.",
  },
];

export default function WorkoutsGrid() {
  const [filter, setFilter] = useState("");

  const filtered = useMemo(
    () =>
      workouts.filter((item) =>
        item.title.toLowerCase().includes(filter.toLowerCase()) ||
        item.type.toLowerCase().includes(filter.toLowerCase())
      ),
    [filter]
  );

  return (
    <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Live search</p>
          <h2 className="text-3xl font-semibold text-white">Filter workouts</h2>
        </div>
        <label className="relative block w-full max-w-sm text-slate-200 sm:w-auto">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search by name or type"
            className="w-full rounded-full border border-white/10 bg-slate-950/95 px-12 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.title} className="rounded-3xl border border-white/10 bg-slate-950/85 p-6 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-slate-900/95">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-fuchsia-500/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-fuchsia-200">{item.type}</span>
              <span className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">{item.length}</span>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200 shadow-[0_10px_30px_rgba(14,198,255,0.10)]">
              <Sparkles className="h-4 w-4" />
              Start now
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
