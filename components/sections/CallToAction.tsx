import { ArrowRight } from "lucide-react";
import { SamuraiReveal } from "@/components/ui/SamuraiReveal";

export function CallToAction() {
  return (
    <section aria-label="Call to action" className="px-6 py-16">
      <SamuraiReveal>
        <div className="mx-auto max-w-4xl rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/15 via-surface to-accent-2/15 px-8 py-14 text-center backdrop-blur">
          <p className="font-mono text-sm uppercase tracking-widest text-accent">Ready When You Are</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s build your next release — right, and on time.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-foreground-muted">
            Senior engineering for teams that can&apos;t afford a slow ramp-up or a shaky launch.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3 text-sm font-semibold text-background transition-transform hover:scale-105"
          >
            Let&apos;s Talk
            <ArrowRight aria-hidden="true" size={16} />
          </a>
        </div>
      </SamuraiReveal>
    </section>
  );
}
