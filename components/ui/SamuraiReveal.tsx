"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { SamuraiGlyph } from "@/components/ui/SamuraiGlyph";

type SamuraiRevealProps = {
  children: ReactNode;
};

export function SamuraiReveal({ children }: SamuraiRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: false, margin: "-120px" });

  if (shouldReduceMotion) {
    return <div ref={ref}>{children}</div>;
  }

  return (
    <div ref={ref} className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-6 z-10 flex justify-center overflow-hidden"
        style={{ perspective: 900 }}
      >
        <motion.div
          data-testid="samurai-reveal-glyph"
          className="h-14 w-14"
          initial={{ opacity: 0, x: -160, rotateY: -120, scale: 0.5 }}
          animate={
            isInView
              ? { opacity: [0, 1, 1, 0], x: [-160, -20, 40, 220], rotateY: [-120, 0, 20, 60], scale: [0.5, 1, 1, 0.6] }
              : { opacity: 0, x: -160, rotateY: -120, scale: 0.5 }
          }
          transition={{ duration: 1, ease: "easeInOut", times: [0, 0.35, 0.55, 1] }}
        >
          <SamuraiGlyph />
        </motion.div>
      </div>

      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
        animate={
          isInView
            ? { clipPath: "inset(0 0% 0 0)", opacity: 1 }
            : { clipPath: "inset(0 100% 0 0)", opacity: 0 }
        }
        transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
