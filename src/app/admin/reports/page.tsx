"use client";

import { useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import { Plus, Trash2, BarChart3 } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { ReportEntry } from "@/lib/mock-data";

const emptyReport: ReportEntry = {
  id: "",
  label: "",
  value: "",
  percent: 0,
  direction: "up",
};

export default function ReportsPage() {
  const reports = useAdminStore((state) => state.reports);
  const addReport = useAdminStore((state) => state.addReport);
  const updateReport = useAdminStore((state) => state.updateReport);
  const deleteReport = useAdminStore((state) => state.deleteReport);
  const [form, setForm] = useState<ReportEntry>(emptyReport);
  const [editId, setEditId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.label || !form.value) {
      setMessage("Заполните все поля отчета.");
      return;
    }
    const entry: ReportEntry = {
      id: editId || `report-${Date.now()}`,
      label: form.label,
      value: form.value,
      percent: form.percent,
      direction: form.direction,
    };
    if (editId) {
      updateReport(entry);
      setMessage("Отчет обновлен.");
    } else {
      addReport(entry);
      setMessage("Новый отчет добавлен.");
    }
    setForm(emptyReport);
    setEditId(null);
  };

  const handleEdit = (entry: ReportEntry) => {
    setEditId(entry.id);
    setForm(entry);
    setMessage("");
  };

  const handleReset = () => {
    setForm(emptyReport);
    setEditId(null);
    setMessage("");
  };

  return (
    <div className="min-h-screen px-6 pb-16 pt-24 sm:px-8 xl:px-10">
      <div className="mx-auto grid max-w-[1480px] gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar active="reports" />
        <main className="space-y-8">
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Reports</p>
                <h1 className="mt-3 text-4xl font-semibold text-white">Create performance analytics</h1>
                <p className="mt-4 max-w-2xl text-slate-300">Добавляй метрики и управляй отчетами для админ-панели.</p>
              </div>
              <div className="inline-flex items-center gap-3 rounded-full bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">
                <BarChart3 className="h-4 w-4" />
                {reports.length} metrics
              </div>
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
            <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Create / Edit report</p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "Label", value: form.label, name: "label" },
                    { label: "Value", value: form.value, name: "value" },
                    { label: "Percent", value: String(form.percent), name: "percent", type: "number" },
                  ].map((field) => (
                    <label key={field.name} className="block text-sm text-slate-200">
                      {field.label}
                      <input
                        type={field.type ?? "text"}
                        value={field.value}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            [field.name]: field.name === "percent" ? Number(e.target.value) : e.target.value,
                          }))
                        }
                        className="mt-3 w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                      />
                    </label>
                  ))}
                </div>
                <label className="block text-sm text-slate-200">
                  Direction
                  <select
                    value={form.direction}
                    onChange={(e) => setForm((prev) => ({ ...prev, direction: e.target.value as ReportEntry["direction"] }))}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                  >
                    <option value="up">up</option>
                    <option value="down">down</option>
                  </select>
                </label>
                {message && <p className="text-sm text-cyan-200">{message}</p>}
                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400">
                    <Plus className="h-4 w-4" /> {editId ? "Update report" : "Add report"}
                  </button>
                  <button type="button" onClick={handleReset} className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-white">
                    <Trash2 className="h-4 w-4" /> Reset
                  </button>
                </div>
              </form>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Report table</p>
              <div className="mt-6 space-y-4">
                {reports.map((entry) => (
                  <article key={entry.id} className="rounded-3xl border border-white/10 bg-black/30 p-5 transition hover:border-cyan-400/30 hover:bg-white/5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-xl font-semibold text-white">{entry.label}</h2>
                        <p className="mt-2 text-sm text-slate-400">{entry.value} · {entry.percent}%</p>
                      </div>
                      <div className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs uppercase tracking-[0.35em] ${entry.direction === "up" ? "bg-emerald-500/10 text-emerald-200" : "bg-rose-500/10 text-rose-200"}`}>
                        {entry.direction}
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => handleEdit(entry)}
                        className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-500/20"
                      >
                        <BarChart3 className="h-4 w-4" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteReport(entry.id)}
                        className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-4 py-2 text-sm text-rose-200 transition hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
