import { FadeIn } from "@/components/ui/FadeIn";
import { FloatingTechBadges } from "@/components/ui/FloatingTechBadges";
import { SamuraiReveal } from "@/components/ui/SamuraiReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" aria-label="Technical skills" className="relative py-24">
      <FloatingTechBadges />

      <div className="relative mx-auto max-w-6xl px-6">
        <SamuraiReveal>
          <SectionHeading
            eyebrow="Toolbox"
            title="Tech stack & skills"
            description="Tools I reach for daily, organized by where they sit in the stack."
          />
        </SamuraiReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, index) => (
            <FadeIn key={category.category} delay={index * 0.05}>
              <div className="h-full rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur">
                <h3 className="font-mono text-sm uppercase tracking-widest text-accent">
                  {category.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="rounded-md border border-border-strong bg-foreground/5 px-3 py-1.5 text-sm text-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
