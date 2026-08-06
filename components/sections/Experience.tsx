import { FadeIn } from "@/components/ui/FadeIn";
import { SamuraiReveal } from "@/components/ui/SamuraiReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" aria-label="Work experience" className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <SamuraiReveal>
          <SectionHeading
            eyebrow="Career"
            title="Experience & impact"
            description="Roles where I owned outcomes, not just tickets."
          />
        </SamuraiReveal>

        <ol className="mt-12 space-y-10 border-l border-border-strong pl-8">
          {experience.map((entry, index) => (
            <FadeIn key={entry.id} delay={index * 0.05}>
              <li className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background"
                />
                <p className="font-mono text-xs uppercase tracking-widest text-accent">{entry.dateRange}</p>
                <h3 className="mt-1 text-lg font-semibold text-foreground">
                  {entry.role} · {entry.company}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-foreground-muted">
                  {entry.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-2">
                      <span aria-hidden="true" className="text-accent">
                        ▹
                      </span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
