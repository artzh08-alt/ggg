import Link from "next/link";
import PublicNavbar from "@/components/PublicNavbar";
import PublicFooter from "@/components/PublicFooter";
import AnimatedBackground from "@/components/AnimatedBackground";
import AnimatedCard from "@/components/AnimatedCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(115,15,255,.24),_transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(14,198,255,.16),_transparent_20%),#02030a] text-slate-100">
      <AnimatedBackground />
      <PublicNavbar />
      <main className="mx-auto grid min-h-screen max-w-7xl gap-16 px-6 py-32 sm:px-8 lg:py-36">
        <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <AnimatedCard delay={0}>
              <span className="inline-flex items-center gap-3 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-100 shadow-[0_0_20px_rgba(14,198,255,0.18)]">
                synthwave fitness tracker
              </span>
            </AnimatedCard>
            <AnimatedCard delay={100}>
              <h1 className="text-5xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-6xl" style={{ animation: "neonFlicker 3s ease-in-out infinite" }}>
                RetroWave — фитнес трекер в стиле 80-х с неоновой энергетикой.
              </h1>
            </AnimatedCard>
            <AnimatedCard delay={200}>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                Управляй тренировками, аналитикой и клиентами через продуманную панель и визуально насыщенный интерфейс.
              </p>
            </AnimatedCard>
            <AnimatedCard delay={300} animation="slideInLeft">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link href="/workouts" className="group inline-flex items-center justify-center rounded-full bg-fuchsia-500 px-7 py-4 text-sm font-semibold text-white shadow-[0_20px_60px_rgba(255,0,255,0.24)] transition hover:bg-fuchsia-400 hover:shadow-[0_30px_80px_rgba(255,0,255,0.35)]" style={{ animation: "glow 3s ease-in-out infinite" }}>
                  Explore workouts
                </Link>
                <Link href="/admin" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-4 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/40 hover:bg-white/10">
                  Enter admin panel
                </Link>
              </div>
            </AnimatedCard>
          </div>

          <AnimatedCard delay={400} animation="slideInRight">
            <div className="relative isolate overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 p-10 shadow-[0_40px_120px_rgba(0,0,0,0.25)] before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(circle_at_top,_rgba(255,0,255,.22),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(14,198,255,.18),_transparent_25%)] sm:p-14" style={{ animation: "float 4s ease-in-out infinite" }}>
              <div className="space-y-6">
                <div className="rounded-[2.4rem] bg-slate-950/90 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.4)]" style={{ animation: "slideInDown 0.8s ease-out" }}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Live synth feed</p>
                      <h2 className="mt-3 text-3xl font-semibold text-white">Dashboard performance</h2>
                    </div>
                    <span className="inline-flex rounded-full bg-fuchsia-500/20 px-4 py-2 text-sm uppercase tracking-[0.35em] text-fuchsia-200" style={{ animation: "pulse 2s ease-in-out infinite" }}>Realtime</span>
                  </div>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/30 hover:bg-white/10" style={{ animation: "slideInUp 0.6s ease-out 0.1s forwards", opacity: 0 }}>
                      <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Neon training plans</p>
                      <p className="mt-3 text-base text-slate-300">Интерактивные планы с адаптацией под личные цели и уровень.</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/30 hover:bg-white/10" style={{ animation: "slideInUp 0.6s ease-out 0.2s forwards", opacity: 0 }}>
                      <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Synth metrics</p>
                      <p className="mt-3 text-base text-slate-300">Графики прогресса, удержание и мотивационные показатели.</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      title: "Retro Fit Programs",
                      description: "Модульные планы тренингов для любой цели: сила, выносливость, восстановление.",
                    },
                    {
                      title: "Personal progress board",
                      description: "Показывает уровень, достижения и динамику прямо в интерфейсе.",
                    },
                    {
                      title: "Synthwave motivation",
                      description: "Стильное оформление и анимации делают процесс тренировки захватывающим.",
                    },
                  ].map((item, idx) => (
                    <article
                      key={item.title}
                      className="rounded-3xl border border-white/10 bg-black/30 p-6 transition hover:-translate-y-1 hover:border-fuchsia-400/30 hover:bg-white/5"
                      style={{
                        animation: `slideInUp 0.6s ease-out ${0.3 + idx * 0.1}s forwards`,
                        opacity: 0,
                      }}
                    >
                      <p className="text-lg font-semibold text-white">{item.title}</p>
                      <p className="mt-3 text-slate-300">{item.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedCard>
        </section>

        <AnimatedCard delay={500}>
          <section className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-[0_40px_120px_rgba(0,0,0,0.25)] md:grid-cols-[1fr_0.9fr]">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Why RetroWave</p>
              <h2 className="text-4xl font-semibold text-white">80s neon interface with modern fitness logic.</h2>
              <p className="text-slate-300">Красивая визуализация, анимации и удобный UX делают работу с тренировками быстрым и вдохновляющим.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-black/30 p-5 transition hover:scale-105">
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Adaptive UI</p>
                  <p className="mt-3 text-slate-300">Подстраивается под любой экран и выглядит отлично на мобильных.</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-black/30 p-5 transition hover:scale-105">
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Interactive admin</p>
                  <p className="mt-3 text-slate-300">CRUD и статусы в реальном времени с управлением через Zustand.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] bg-slate-950/90 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.3)]" style={{ animation: "float 5s ease-in-out infinite" }}>
              <div className="space-y-6">
                <div className="rounded-[1.8rem] border border-cyan-400/20 bg-black/60 p-6">
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Synth tracker</p>
                  <p className="mt-4 text-3xl font-semibold text-white" style={{ animation: "neonFlicker 3s ease-in-out infinite" }}>Progress feels alive.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "UI", value: "Neon" },
                    { label: "UX", value: "Fast" },
                    { label: "State", value: "Zustand" },
                    { label: "Theme", value: "80s glow" },
                  ].map((item, idx) => (
                    <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center transition hover:border-cyan-300/40 hover:bg-white/10" style={{
                      animation: `bounce 1s ease-in-out infinite`,
                      animationDelay: `${idx * 0.1}s`,
                    }}>
                      <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">{item.label}</p>
                      <p className="mt-3 text-2xl font-semibold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </AnimatedCard>

        <PublicFooter />
      </main>
    </div>
  );
}
