type ProjectCardProps = {
  title: string;
  description: string;
  tech: string[];
  link: string;
};

export function ProjectCard({
  title,
  description,
  tech,
  link,
}: ProjectCardProps) {
  return (
    <a
      href={link}
      className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-white/[0.06]"
    >
      <h3 className="text-xl font-bold text-white">{title}</h3>

      <p className="mt-4 text-sm leading-7 text-slate-300">{description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-slate-900 px-3 py-1 text-xs text-cyan-300"
          >
            {item}
          </span>
        ))}
      </div>

      <p className="mt-6 text-sm font-semibold text-cyan-300">
        View project →
      </p>
    </a>
  );
}