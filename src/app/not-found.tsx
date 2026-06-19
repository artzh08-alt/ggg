import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#02030a] px-6 text-slate-100">
      <div className="max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-12 text-center shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">404</p>
        <h1 className="mt-6 text-5xl font-semibold text-white">Page not found</h1>
        <p className="mt-4 text-slate-300">Кажется, вы попали в песочные дюны неонового города. Вернись на главную страницу, чтобы продолжить тренировку.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-fuchsia-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400">
          Back to RetroWave
        </Link>
      </div>
    </div>
  );
}
