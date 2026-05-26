import { SectionHeading } from "@/app/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading label="About" title="Backend-focused developer" />

      <div className="grid gap-8 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:col-span-2">
          <p className="text-lg leading-9 text-slate-300">
            I’m a Laravel/PHP backend developer focused on enterprise systems,
            LMS platforms, attendance, feedback, analytics, APIs, database
            design, and server deployment.
          </p>
        </div>

        <div className="rounded-3xl border border-cyan-400/30 bg-cyan-400/10 p-8">
          <p className="text-5xl font-black text-white">1+</p>
          <p className="mt-3 text-slate-300">Year building real projects in Dubai</p>
        </div>
      </div>
    </section>
  );
}
