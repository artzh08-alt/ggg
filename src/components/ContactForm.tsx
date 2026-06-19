"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Reach out</p>
        <h2 className="text-3xl font-semibold text-white">Let&apos;s build your next workout flow.</h2>
        <p className="text-slate-300">Сообщите нам о своей цели, и мы подготовим адаптивный ретро-фитнес план.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-200">
            Name
            <input
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full rounded-3xl border border-white/10 bg-slate-950/95 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
              placeholder="Nova Vega"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-200">
            Email
            <input
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              className="w-full rounded-3xl border border-white/10 bg-slate-950/95 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
              placeholder="nova@retrofit.io"
              type="email"
            />
          </label>
        </div>

        <label className="space-y-2 text-sm text-slate-200">
          Message
          <textarea
            value={form.message}
            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
            rows={5}
            className="w-full rounded-3xl border border-white/10 bg-slate-950/95 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            placeholder="Your fitness goal..."
          />
        </label>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400"
          >
            Send message
            <Send className="h-4 w-4" />
          </button>
          {status !== "idle" && (
            <p className={`text-sm ${status === "success" ? "text-emerald-300" : "text-rose-300"}`}>
              {status === "success"
                ? "Сообщение отправлено! Мы скоро свяжемся."
                : "Заполните все поля, чтобы отправить сообщение."}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
