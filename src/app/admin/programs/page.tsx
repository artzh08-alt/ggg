"use client";

import { useMemo, useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import { Plus, Trash2, Edit3, CircleDot } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { Program } from "@/lib/mock-data";

const initialForm = {
  id: "",
  title: "",
  level: "",
  duration: "",
  price: "",
  features: "",
  active: true,
};

export default function ProgramsPage() {
  const programs = useAdminStore((state) => state.programs);
  const addProgram = useAdminStore((state) => state.addProgram);
  const updateProgram = useAdminStore((state) => state.updateProgram);
  const deleteProgram = useAdminStore((state) => state.deleteProgram);
  const toggleProgramActive = useAdminStore((state) => state.toggleProgramActive);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const features = form.features.split(",").map((item) => item.trim()).filter(Boolean);
    if (!form.title || !form.level || !form.duration || !form.price) {
      setMessage("Заполните все поля перед сохранением.");
      return;
    }
    const updatedProgram: Program = {
      id: editId || `program-${Date.now()}`,
      title: form.title,
      level: form.level,
      duration: form.duration,
      price: form.price,
      features,
      active: form.active,
    };
    if (editId) {
      updateProgram(updatedProgram);
      setMessage("Программа обновлена.");
    } else {
      addProgram(updatedProgram);
      setMessage("Новая программа добавлена.");
    }
    setForm(initialForm);
    setEditId(null);
  };

  const handleEdit = (program: Program) => {
    setEditId(program.id);
    setForm({
      ...program,
      features: program.features.join(", "),
    });
    setMessage("");
  };

  const handleReset = () => {
    setForm(initialForm);
    setEditId(null);
    setMessage("");
  };

  const completedCount = useMemo(
    () => programs.filter((program) => program.active).length,
    [programs]
  );

  return (
    <div className="min-h-screen px-6 pb-16 pt-24 sm:px-8 xl:px-10">
      <div className="mx-auto grid max-w-[1480px] gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar active="programs" />
        <main className="space-y-8">
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Programs</p>
                <h1 className="mt-3 text-4xl font-semibold text-white">Custom workout plans</h1>
                <p className="mt-4 max-w-2xl text-slate-300">Добавляй, редактируй и отключай планы для клиентов RetroWave.</p>
              </div>
              <div className="flex items-center gap-3 rounded-full bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">
                <CircleDot className="h-4 w-4" />
                {completedCount} active plans
              </div>
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
            <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Create / Edit</p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "Title", value: form.title, name: "title" },
                    { label: "Level", value: form.level, name: "level" },
                    { label: "Duration", value: form.duration, name: "duration" },
                    { label: "Price", value: form.price, name: "price" },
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
                  Features (comma separated)
                  <input
                    value={form.features}
                    onChange={(e) => setForm((prev) => ({ ...prev, features: e.target.value }))}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                  />
                </label>
                <label className="inline-flex items-center gap-3 text-sm text-slate-200">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => setForm((prev) => ({ ...prev, active: e.target.checked }))}
                    className="h-4 w-4 rounded border-white/20 bg-slate-800 text-cyan-400"
                  />
                  Active plan
                </label>
                {message && <p className="text-sm text-cyan-200">{message}</p>}
                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400">
                    <Plus className="h-4 w-4" />
                    {editId ? "Update program" : "Save program"}
                  </button>
                  <button type="button" onClick={handleReset} className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-white">
                    Reset
                  </button>
                </div>
              </form>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Programs list</p>
              <div className="mt-6 space-y-4">
                {programs.map((program) => (
                  <article key={program.id} className="rounded-3xl border border-white/10 bg-black/30 p-5 transition hover:border-cyan-400/30 hover:bg-white/5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-xl font-semibold text-white">{program.title}</h2>
                        <p className="mt-2 text-sm text-slate-400">{program.level} · {program.duration} · {program.price}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.35em]">
                        <span className={`rounded-full px-3 py-1 ${program.active ? "bg-emerald-500/10 text-emerald-200" : "bg-rose-500/10 text-rose-200"}`}>
                          {program.active ? "Active" : "Paused"}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-300">
                      {program.features.map((feature) => (
                        <span key={feature} className="rounded-full bg-white/5 px-3 py-1">{feature}</span>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button type="button" onClick={() => handleEdit(program)} className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-500/20">
                        <Edit3 className="h-4 w-4" /> Edit
                      </button>
                      <button type="button" onClick={() => deleteProgram(program.id)} className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-4 py-2 text-sm text-rose-200 transition hover:bg-rose-500/20">
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                      <button type="button" onClick={() => toggleProgramActive(program.id)} className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                        <CircleDot className="h-4 w-4" /> Toggle active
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
