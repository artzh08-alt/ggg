import SectionHeading from "@/components/SectionHeading";
import WorkoutsGrid from "@/components/WorkoutsGrid";
import PublicFooter from "@/components/PublicFooter";

export default function WorkoutsPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(255,38,202,.16),_transparent_22%),radial-gradient(circle_at_bottom_left,_rgba(14,198,255,.12),_transparent_25%),#03040c] text-slate-100">
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-20 px-6 py-24 sm:px-8">
        <section className="space-y-12">
          <SectionHeading
            title="Workout library"
            description="Выбери свой следующий сет из готовых ретро-программ или найди тренировку по настроению."
          />
          <WorkoutsGrid />
        </section>
        <PublicFooter />
      </main>
    </div>
  );
}
