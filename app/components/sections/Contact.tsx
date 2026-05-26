import { siteConfig } from "@/app/lib/constants";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
      <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/20 to-blue-500/10 p-10 text-center">
        <h2 className="text-4xl font-black text-white">Let’s build something useful.</h2>

        <p className="mx-auto mt-4 max-w-2xl text-slate-300">
          I’m open to backend, Laravel, API, dashboard, and automation projects.
        </p>

        <a
          href={`mailto:${siteConfig.email}`}
          className="mt-8 inline-block rounded-full bg-cyan-400 px-8 py-4 font-bold text-slate-950"
        >
          Email Me
        </a>
      </div>
    </section>
  );
}
