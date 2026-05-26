import { skills } from "@/app/data/skills";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading label="Skills" title="Tools I work with" />

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center font-semibold text-white"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
