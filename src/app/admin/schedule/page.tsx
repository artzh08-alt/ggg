"use client";

import { useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import { Plus, Trash2, RefreshCcw, CalendarDays, Edit3 } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { ScheduleItem } from "@/lib/mock-data";

const emptyItem: ScheduleItem = {
  id: "",
  title: "",
  time: "",
  trainer: "",
  status: "planned",
};

export default function SchedulePage() {
  const schedule = useAdminStore((state) => state.schedule);
  const addScheduleItem = useAdminStore((state) => state.addScheduleItem);
  const updateScheduleItem = useAdminStore((state) => state.updateScheduleItem);
  const deleteScheduleItem = useAdminStore((state) => state.deleteScheduleItem);
  const toggleScheduleStatus = useAdminStore((state) => state.toggleScheduleStatus);
  const [form, setForm] = useState<ScheduleItem>(emptyItem);
  const [editId, setEditId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title || !form.time || !form.trainer) {
      setMessage("Заполните все поля расписания.");
      return;
    }
    const item: ScheduleItem = {
      id: editId || `schedule-${Date.now()}`,
      title: form.title,
      time: form.time,
      trainer: form.trainer,
      status: form.status,
    };
    if (editId) {
      updateScheduleItem(item);
      setMessage("Сессия обновлена.");
    } else {
      addScheduleItem(item);
      setMessage("Новая сессия добавлена.");
    }
    setForm(emptyItem);
    setEditId(null);
  };

  const handleEdit = (item: ScheduleItem) => {
    setEditId(item.id);
    setForm(item);
    setMessage("");
  };

  const handleReset = () => {
    setForm(emptyItem);
    setEditId(null);
    setMessage("");
  };

  return (
    <div className="min-h-screen px-6 pb-16 pt-24 sm:px-8 xl:px-10">
      <div className="mx-auto grid max-w-[1480px] gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar active="schedule" />
        <main className="space-y-8">
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Schedule</p>
                <h1 className="mt-3 text-4xl font-semibold text-white">Manage training sessions</h1>
                <p className="mt-4 max-w-2xl text-slate-300">Добавляй и обновляй расписание, переключай статусы сессий.</p>
              </div>
              <div className="inline-flex items-center gap-3 rounded-full bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">
                <CalendarDays className="h-4 w-4" />
                {schedule.length} sessions
              </div>
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
            <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Create / Edit session</p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "Title", value: form.title, name: "title" },
                    { label: "Time", value: form.time, name: "time" },
                    { label: "Trainer", value: form.trainer, name: "trainer" },
                  ].map((field) => (
                    <label key={field.name} className="block text-sm text-slate-200">
                      {field.label}
                      <input
                        value={field.value}
                        onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }))}
                        className="mt-3 w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                      />
                    </label>
                  ))}
                </div>
                <label className="block text-sm text-slate-200">
                  Status
                  <select
                    value={form.status}
                    onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as ScheduleItem["status"] }))}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                  >
                    <option value="planned">planned</option>
                    <option value="done">done</option>
                    <option value="skipped">skipped</option>
                  </select>
                </label>
                {message && <p className="text-sm text-cyan-200">{message}</p>}
                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400">
                    <Plus className="h-4 w-4" /> {editId ? "Update session" : "Add session"}
                  </button>
                  <button type="button" onClick={handleReset} className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-white">
                    <RefreshCcw className="h-4 w-4" /> Reset
                  </button>
                </div>
              </form>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Session list</p>
              <div className="mt-6 space-y-4">
                {schedule.map((item) => (
                  <article key={item.id} className="rounded-3xl border border-white/10 bg-black/30 p-5 transition hover:border-cyan-400/30 hover:bg-white/5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-xl font-semibold text-white">{item.title}</h2>
                        <p className="mt-2 text-sm text-slate-400">{item.time} · {item.trainer}</p>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200">
                        {item.status}
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-300">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-500/20"
                        >
                          <Edit3 className="h-4 w-4" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteScheduleItem(item.id)}
                          className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-4 py-2 text-sm text-rose-200 transition hover:bg-rose-500/20"
                        >
                          <Trash2 className="h-4 w-4" /> Delete
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleScheduleStatus(item.id)}
                        className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
                      >
                        <CalendarDays className="h-4 w-4" /> Toggle status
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
