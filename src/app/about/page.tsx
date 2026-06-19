import SectionHeading from "@/components/SectionHeading";
import PublicFooter from "@/components/PublicFooter";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,20,147,.18),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(14,198,255,.14),_transparent_25%),#02020a] text-slate-100">
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-20 px-6 py-24 sm:px-8">
        <section className="space-y-12">
          <SectionHeading
            title="RetroWave experience"
            description="Фитнес-трекер для тех, кто хочет прокачать тело под неоновые ритмы и прогрессивные метрики."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Synthwave journey",
                text: "Тренировки с яркой ретро-стилистикой, которая мотивирует и делает процесс запоминающимся.",
              },
              {
                title: "Smart tracking",
                text: "Статистика прогресса, графики и метрики доступны в любой момент в вашем личном кабинете.",
              },
              {
                title: "Community pulse",
                text: "Поддержка и челленджи для тех, кто хочет заниматься регулярно и без затухания мотивации.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/30">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">{item.title}</p>
                <p className="mt-4 text-base leading-7 text-slate-300">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Mission</p>
              <h2 className="text-4xl font-semibold text-white">We make every workout feel cinematic.</h2>
              <p className="text-slate-300">RetroWave сочетают эстетическую атмосферу 80-х с удобными инструментами для создания, анализа и управления тренировочным процессом.</p>
            </div>
            <div className="space-y-4 rounded-[2rem] border border-cyan-400/10 bg-black/30 p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">What you get</p>
              <ul className="space-y-3 text-slate-300">
                <li>• Адаптивные планы тренировок и программы</li>
                <li>• Интерактивная админка для CRUD управления</li>
                <li>• Визуальные метрики и улучшенное отображение прогресса</li>
                <li>• Современная поддержка мобильных устройств</li>
              </ul>
            </div>
          </div>
        </section>

        <PublicFooter />
      </main>
    </div>
  );
}
