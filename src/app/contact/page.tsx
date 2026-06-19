import ContactForm from "@/components/ContactForm";
import PublicFooter from "@/components/PublicFooter";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,20,147,.18),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(14,198,255,.14),_transparent_25%),#02020a] text-slate-100">
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-20 px-6 py-24 sm:px-8">
        <section className="space-y-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Contact</p>
            <h1 className="text-4xl font-semibold text-white">Get in touch with RetroWave.</h1>
            <p className="max-w-3xl text-slate-300">Оставь заявку на демо, дополнительную информацию или поддержку по продукту.</p>
          </div>
          <ContactForm />
        </section>
        <PublicFooter />
      </main>
    </div>
  );
}
