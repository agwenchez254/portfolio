type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-mono text-sm uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base text-slate-400">{description}</p> : null}
    </div>
  );
}
