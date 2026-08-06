"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Avatar } from "@/components/ui/Avatar";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";

const PIXELS_PER_SECOND = 40;

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const loopItems = testimonials.length > 0 ? [...testimonials, ...testimonials] : [];

  useEffect(() => {
    if (shouldReduceMotion || testimonials.length === 0) return;
    const track = trackRef.current;
    if (!track) return;

    let frameId: number;
    let lastTimestamp: number | null = null;

    function step(timestamp: number) {
      if (!track) return;
      if (lastTimestamp === null) lastTimestamp = timestamp;
      const elapsed = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      if (!isPaused) {
        track.scrollLeft += PIXELS_PER_SECOND * elapsed;
        const halfWidth = track.scrollWidth / 2;
        if (track.scrollLeft >= halfWidth) {
          track.scrollLeft -= halfWidth;
        }
      }

      frameId = requestAnimationFrame(step);
    }

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isPaused, shouldReduceMotion]);

  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" aria-label="Recommendations" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Recommendations"
            title="What colleagues say"
            description="A few words from people I've shipped banking and lending platforms with."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div
            ref={trackRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            className="mt-12 flex gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {loopItems.map((testimonial, i) => (
              <figure
                key={`${testimonial.id}-${i}`}
                className="w-[85vw] shrink-0 rounded-2xl border border-border bg-surface/60 p-8 backdrop-blur sm:w-[26rem]"
              >
                <blockquote className="text-lg leading-relaxed text-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Avatar name={testimonial.name} src={testimonial.avatarUrl} />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-foreground-muted">{testimonial.title}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
