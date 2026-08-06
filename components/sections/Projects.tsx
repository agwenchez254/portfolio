import { FadeIn } from "@/components/ui/FadeIn";
import { SamuraiReveal } from "@/components/ui/SamuraiReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" aria-label="Featured projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SamuraiReveal>
          <SectionHeading
            eyebrow="Featured Work"
            title="Projects that shipped and mattered"
            description="A selection of production systems I designed, built, and maintained."
          />
        </SamuraiReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.05}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
