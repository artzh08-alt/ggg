"use client";

import { useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import { Plus, Trash2, Edit3, UserCheck2 } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { Client } from "@/lib/mock-data";

const emptyForm: Client = {
  id: "",
  name: "",
  goal: "",
  progress: 0,
  email: "",
  status: "active",
};

export default function ClientsPage() {
  const clients = useAdminStore((state) => state.clients);
  const addClient = useAdminStore((state) => state.addClient);
  const updateClient = useAdminStore((state) => state.updateClient);
  const deleteClient = useAdminStore((state) => state.deleteClient);
  const [form, setForm] = useState<Client>(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name || !form.goal || !form.email) {
      setMessage("Заполните все поля клиента.");
      return;
    }
    const updatedClient: Client = {
      id: editId || `client-${Date.now()}`,
      name: form.name,
      goal: form.goal,
      progress: form.progress,
      email: form.email,
      status: form.status,
    };
    if (editId) {
      updateClient(updatedClient);
      setMessage("Профиль клиента обновлен.");
    } else {
      addClient(updatedClient);
      setMessage("Новый клиент добавлен.");
    }
    setForm(emptyForm);
    setEditId(null);
  };

  const handleEdit = (client: Client) => {
    setEditId(client.id);
    setForm(client);
    setMessage("");
  };

  const handleReset = () => {
    setForm(emptyForm);
    setEditId(null);
    setMessage("");
  };

  return (
    <div className="min-h-screen px-6 pb-16 pt-24 sm:px-8 xl:px-10">
      <div className="mx-auto grid max-w-[1480px] gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar active="clients" />
        <main className="space-y-8">
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Clients</p>
                <h1 className="mt-3 text-4xl font-semibold text-white">Manage client profiles</h1>
                <p className="mt-4 max-w-2xl text-slate-300">Создавай, редактируй и отслеживай прогресс ваших клиентов.</p>
              </div>
              <div className="inline-flex items-center gap-3 rounded-full bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                <UserCheck2 className="h-4 w-4" />
                {clients.length} active profiles
              </div>
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
            <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Create / Edit client</p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "Name", value: form.name, name: "name" },
                    { label: "Goal", value: form.goal, name: "goal" },
                    { label: "Email", value: form.email, name: "email" },
                    { label: "Progress", value: String(form.progress), name: "progress", type: "number" },
                  ].map((field) => (
                    <label key={field.name} className="block text-sm text-slate-200">
                      {field.label}
                      <input
                        type={field.type ?? "text"}
                        value={field.value}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            [field.name]: field.name === "progress" ? Number(e.target.value) : e.target.value,
                          }))
                        }
                        className="mt-3 w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                      />
                    </label>
                  ))}
                </div>
                <label className="block text-sm text-slate-200">
                  Status
                  <select
                    value={form.status}
                    onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as Client["status"] }))}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                  >
                    <option value="active">active</option>
                    <option value="paused">paused</option>
                    <option value="trial">trial</option>
                  </select>
                </label>
                {message && <p className="text-sm text-cyan-200">{message}</p>}
                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400">
                    <Plus className="h-4 w-4" /> {editId ? "Save changes" : "Add client"}
                  </button>
                  <button type="button" onClick={handleReset} className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-white">
                    Reset
                  </button>
                </div>
              </form>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Client list</p>
              <div className="mt-6 space-y-4">
                {clients.map((client) => (
                  <article key={client.id} className="rounded-3xl border border-white/10 bg-black/30 p-5 transition hover:border-cyan-400/30 hover:bg-white/5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-xl font-semibold text-white">{client.name}</h2>
                        <p className="mt-2 text-sm text-slate-400">{client.goal} · {client.email}</p>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200">
                        {client.status}
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-300">
                      <p>Progress: {client.progress}%</p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(client)}
                          className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-500/20"
                        >
                          <Edit3 className="h-4 w-4" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteClient(client.id)}
                          className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-4 py-2 text-sm text-rose-200 transition hover:bg-rose-500/20"
                        >
                          <Trash2 className="h-4 w-4" /> Delete
                        </button>
                      </div>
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
