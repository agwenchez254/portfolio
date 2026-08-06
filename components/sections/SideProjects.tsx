import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SideProjectCard } from "@/components/ui/SideProjectCard";
import { sideProjects } from "@/lib/data";

export function SideProjects() {
  return (
    <section id="side-projects" aria-label="Side projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Side Projects"
          title="Concepts I've designed and built end-to-end"
          description="Live, clickable product builds — click any preview to try the real thing."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sideProjects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.05}>
              <SideProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
