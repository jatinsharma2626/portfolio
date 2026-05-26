import { projects } from "@/app/data/projects";
import { ProjectCard } from "@/app/components/ui/ProjectCard";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading label="Projects" title="Selected work" />

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
