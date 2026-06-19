import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/70 py-10 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm font-semibold text-cyan-200">RetroWave Fitness</p>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            High-energy fitness tracker inspired by synthwave aesthetics, designed for modern workout journeys.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <Link href="/workouts" className="transition hover:text-white">Workouts</Link>
          <Link href="/about" className="transition hover:text-white">About</Link>
          <Link href="/contact" className="transition hover:text-white">Contact</Link>
          <Link href="/admin" className="transition hover:text-white">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
