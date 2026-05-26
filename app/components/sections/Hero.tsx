import { siteConfig } from "@/app/lib/constants";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      <div className="absolute left-1/2 top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
          {siteConfig.role}
        </p>

        <h1 className="max-w-5xl text-5xl font-black leading-tight text-white md:text-7xl">
          Building powerful backend systems with clean architecture.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          I build Laravel, PHP, MySQL, API, LMS, event management, reporting,
          and automation systems with focus on performance, security, and real
          business use.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            See Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/15 px-7 py-4 font-bold text-white transition hover:border-cyan-300"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
