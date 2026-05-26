type SectionHeadingProps = {
  label: string;
  title: string;
};

export function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
        {label}
      </p>
      <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">
        {title}
      </h2>
    </div>
  );
}
