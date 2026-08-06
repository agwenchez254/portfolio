"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type CodeLine = {
  id: string;
  widthPercent: number;
  color: string;
};

const CODE_LINES: CodeLine[] = [
  { id: "line-1", widthPercent: 38, color: "var(--color-accent)" },
  { id: "line-2", widthPercent: 62, color: "#e2e8f0" },
  { id: "line-3", widthPercent: 28, color: "var(--color-accent-3)" },
  { id: "line-4", widthPercent: 70, color: "#e2e8f0" },
  { id: "line-5", widthPercent: 46, color: "var(--color-accent-2)" },
  { id: "line-6", widthPercent: 20, color: "#e2e8f0" },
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

          <div className="space-y-2.5">
            {CODE_LINES.map((line, index) => (
              <div key={line.id} className="h-2 rounded-full bg-white/5">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: line.color }}
                  initial={{ width: shouldReduceMotion ? `${line.widthPercent}%` : "0%" }}
                  animate={{ width: isInView || shouldReduceMotion ? `${line.widthPercent}%` : "0%" }}
                  transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
                />
              </div>
            ))}
            {!shouldReduceMotion ? (
              <motion.span
                className="inline-block h-4 w-1.5 bg-accent"
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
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
