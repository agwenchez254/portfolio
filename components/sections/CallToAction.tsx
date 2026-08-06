"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CallToAction() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-label="Call to action" className="px-6 py-16">
      <motion.div
        className="mx-auto max-w-4xl rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/15 via-surface to-accent-2/15 px-8 py-14 text-center backdrop-blur"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                boxShadow: [
                  "0 0 0px 0px color-mix(in srgb, var(--color-accent) 0%, transparent)",
                  "0 0 45px 6px color-mix(in srgb, var(--color-accent) 35%, transparent)",
                  "0 0 0px 0px color-mix(in srgb, var(--color-accent) 0%, transparent)",
                ],
              }
        }
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="font-mono text-sm uppercase tracking-widest text-accent">Ready When You Are</p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Let&apos;s build your next release — right, and on time.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-foreground-muted">
          Senior engineering for teams that can&apos;t afford a slow ramp-up or a shaky launch.
        </p>
        <motion.a
          href="#contact"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-8 py-3.5 text-base font-semibold text-background transition-transform hover:scale-105"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  boxShadow: [
                    "0 0 0px 0px color-mix(in srgb, var(--color-accent) 60%, transparent)",
                    "0 0 25px 4px color-mix(in srgb, var(--color-accent) 60%, transparent)",
                    "0 0 0px 0px color-mix(in srgb, var(--color-accent) 60%, transparent)",
                  ],
                }
          }
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Let&apos;s Talk
          <ArrowRight aria-hidden="true" size={16} />
        </motion.a>
      </motion.div>
    </section>
  );
}
