import { Mail } from "lucide-react";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { FadeIn } from "@/components/ui/FadeIn";
import { FloatingShapes } from "@/components/ui/FloatingShapes";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_color-mix(in_srgb,var(--color-accent)_18%,transparent),_transparent_60%)]"
      />

      {/* <FloatingShapes /> */}

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <FadeIn>
          <AvailabilityBadge label={profile.availability} />
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="mt-8  bg-clip-text text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            {profile.tagline}
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">{profile.bio}</p>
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
              className="rounded-md border border-white/10 bg-surface/60 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition-colors hover:border-accent/50"
            >
              Download Resume
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="mt-8 flex items-center justify-center gap-6">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-slate-400 hover:text-accent">
              <GithubIcon size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-slate-400 hover:text-accent">
              <LinkedinIcon size={20} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="text-slate-400 hover:text-accent">
              <Mail size={20} />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
