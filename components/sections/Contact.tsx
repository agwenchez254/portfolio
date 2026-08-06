import { Mail } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SamuraiReveal } from "@/components/ui/SamuraiReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { profile } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="py-24">
      <div className="mx-auto max-w-2xl px-6">
        <SamuraiReveal>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's build something"
            description="Have a role, project, or idea in mind? Send a message or reach out directly."
          />
        </SamuraiReveal>

        <FadeIn delay={0.1}>
          <div className="mt-12 rounded-2xl border border-border bg-surface/40 p-8 backdrop-blur">
            <ContactForm />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-8 flex flex-col items-center gap-4 text-center">
            <a href={`mailto:${profile.email}`} className="text-sm text-foreground-muted hover:text-accent">
              or email me directly at <span className="text-accent">{profile.email}</span>
            </a>
            <div className="flex items-center gap-6">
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
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
