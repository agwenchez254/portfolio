import { Check } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SamuraiReveal } from "@/components/ui/SamuraiReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { pricingTiers } from "@/lib/data";

export function Pricing() {
  return (
    <section id="pricing" aria-label="Engagement packages" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SamuraiReveal>
          <SectionHeading
            eyebrow="Engagement Packages"
            title="Ways to work together"
            description="Scoped engagements built around how banking and fintech teams actually ship — pick what fits, or talk it through first."
          />
        </SamuraiReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {pricingTiers.map((tier, index) => (
            <FadeIn key={tier.id} delay={index * 0.05}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-2xl border p-6 backdrop-blur",
                  tier.highlighted
                    ? "border-accent bg-surface/80 shadow-[0_0_30px_color-mix(in_srgb,var(--color-accent)_25%,transparent)]"
                    : "border-border bg-surface/60"
                )}
              >
                {tier.highlighted ? (
                  <span className="mb-3 inline-flex w-fit items-center rounded-full bg-accent/15 px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent">
                    Recommended
                  </span>
                ) : null}

                <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
                <p className="mt-2 text-sm text-foreground-muted">{tier.description}</p>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-foreground">{tier.price}</span>
                  <span className="text-sm text-foreground-subtle">{tier.billingNote}</span>
                </div>

                <ul className="mt-6 flex-1 space-y-2 text-sm text-foreground-muted">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-6 inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-semibold transition-colors",
                    tier.highlighted
                      ? "bg-accent text-background hover:opacity-90"
                      : "border border-border-strong text-foreground hover:border-accent/50"
                  )}
                >
                  {tier.ctaLabel}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
