"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/lib/data";

type TerminalLine = {
  id: string;
  text: string;
  className: string;
  flash?: boolean;
};

const LINES: TerminalLine[] = [
  { id: "whoami", text: "$ whoami", className: "text-accent" },
  { id: "nickname", text: profile.nickName, className: "text-slate-300" },
  { id: "init", text: `$ ./init-portfolio.sh --name "${profile.name}"`, className: "text-accent" },
  { id: "loaded", text: "✓ Profile loaded", className: "text-slate-300" },
  { id: "role", text: `✓ Role: ${profile.role}`, className: "text-slate-300" },
  { id: "experience", text: "✓ Experience: 6+ years", className: "text-accent-3", flash: true },
  {
    id: "stack",
    text: "✓ Stack: React · Next.js · Angular · Node.js · TypeScript",
    className: "text-accent-2",
  },
  { id: "status", text: `✓ Status: ${profile.availability}`, className: "text-slate-300" },
];

export function LaptopCodeVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <div ref={ref} data-testid="laptop-code-visual" aria-hidden="true" className="mx-auto w-full max-w-md">
      <motion.div
        style={{ perspective: 800 }}
        animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="rounded-t-xl border-[10px] border-b-0 border-slate-800 bg-[#0d1117] p-4 shadow-2xl"
          style={{ transform: "rotateX(6deg)" }}
        >
          <div className="mb-3 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
          </div>

          <div className="space-y-1.5 font-mono text-[11px] leading-relaxed sm:text-xs">
            {LINES.map((line, index) => (
              <motion.div
                key={line.id}
                className={line.className}
                initial={{ opacity: shouldReduceMotion ? 1 : 0, x: shouldReduceMotion ? 0 : -8 }}
                animate={
                  isInView || shouldReduceMotion
                    ? line.flash
                      ? { opacity: [0, 1, 0.4, 1], x: 0 }
                      : { opacity: 1, x: 0 }
                    : { opacity: 0, x: -8 }
                }
                transition={
                  line.flash
                    ? { duration: 1.6, delay: index * 0.35, repeat: Infinity, repeatDelay: 1.2 }
                    : { duration: 0.4, delay: index * 0.35, ease: "easeOut" }
                }
              >
                {line.text}
              </motion.div>
            ))}
            {!shouldReduceMotion ? (
              <motion.span
                className="inline-block h-3 w-1.5 bg-accent"
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  times: [0, 0.5, 0.5, 1],
                  delay: LINES.length * 0.35,
                }}
              />
            ) : null}
          </div>
        </div>

        <div className="h-3 rounded-b-xl bg-slate-800" />
        <div className="mx-auto h-1.5 w-24 rounded-b-md bg-slate-700" />
      </motion.div>
    </div>
  );
}
