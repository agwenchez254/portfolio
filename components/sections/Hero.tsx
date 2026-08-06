import { Mail } from "lucide-react";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { FadeIn } from "@/components/ui/FadeIn";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { LaptopCodeVisual } from "@/components/ui/LaptopCodeVisual";
import { MouseSpotlight } from "@/components/ui/MouseSpotlight";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_color-mix(in_srgb,var(--color-accent)_18%,transparent),_transparent_60%)]"
      />

      <MouseSpotlight />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <FadeIn>
          <AvailabilityBadge label={profile.availability} />
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="mt-8 text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            {profile.tagline}
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground-muted">{profile.bio}</p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-background transition-transform hover:scale-105"
            >
              View Work
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="rounded-md border border-border-strong bg-surface/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-accent/50"
            >
              Download Resume
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="mt-8 flex items-center justify-center gap-6">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-foreground-muted hover:text-accent">
              <GithubIcon size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-foreground-muted hover:text-accent">
              <LinkedinIcon size={20} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="text-foreground-muted hover:text-accent">
              <Mail size={20} />
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="mt-14">
            <LaptopCodeVisual />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
