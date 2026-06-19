export default function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl space-y-3">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">RetroWave Fitness</p>
      <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h2>
      <p className="text-slate-300 sm:text-lg">{description}</p>
    </div>
  );
}
