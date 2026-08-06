"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type CodeGlyph = {
  id: string;
  label: string;
  triggerStart: number;
  travelX: number;
  travelY: number;
};

const CODE_GLYPHS: CodeGlyph[] = [
  { id: "glyph-1", label: "{ }", triggerStart: 0.08, travelX: 26, travelY: -18 },
  { id: "glyph-2", label: "01", triggerStart: 0.35, travelX: -22, travelY: -16 },
  { id: "glyph-3", label: "</>", triggerStart: 0.62, travelX: 24, travelY: -14 },
  { id: "glyph-4", label: ";", triggerStart: 0.88, travelX: -18, travelY: -20 },
];

function CodeGlyphSpan({ glyph, scrollYProgress }: { glyph: CodeGlyph; scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const start = glyph.triggerStart;
  const opacity = useTransform(scrollYProgress, [start, start + 0.03, start + 0.09], [0, 1, 0]);
  const x = useTransform(scrollYProgress, [start, start + 0.09], [0, glyph.travelX]);
  const y = useTransform(scrollYProgress, [start, start + 0.09], [0, glyph.travelY]);

  return (
    <motion.span
      style={{ opacity, x, y }}
      className="absolute right-6 top-6 font-mono text-[10px] text-accent"
    >
      {glyph.label}
    </motion.span>
  );
}

export function SamuraiScrollWidget() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const rotateY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const bob = useTransform(scrollYProgress, [0, 0.5, 1], [0, -10, 0]);
  const swordSwing = useTransform(scrollYProgress, [0, 0.06, 0.14, 1], [-14, 14, -6, 6]);

  return (
    <div
      data-testid="samurai-scroll-widget"
      aria-hidden="true"
      className="pointer-events-none fixed bottom-6 right-4 z-40 hidden opacity-60 sm:block md:bottom-8 md:right-8"
      style={{ perspective: 800 }}
    >
      <motion.div
        className="relative h-24 w-24 text-slate-900 md:h-32 md:w-32"
        style={
          shouldReduceMotion
            ? undefined
            : { rotateY, y: bob, transformStyle: "preserve-3d" }
        }
      >
        <svg viewBox="0 0 100 140" className="h-full w-full drop-shadow-[0_0_10px_rgba(0,0,0,0.35)]">
          <path d="M30 18 Q50 4 70 18 L66 26 Q50 16 34 26 Z" fill="currentColor" />
          <rect x="48" y="4" width="4" height="12" fill="currentColor" />
          <circle cx="50" cy="30" r="12" fill="currentColor" />
          <path d="M34 42 L66 42 L78 130 L22 130 Z" fill="currentColor" />
          <rect x="30" y="80" width="40" height="6" fill="var(--color-accent)" opacity="0.85" />
          <path d="M62 48 L82 30 L88 36 L70 56 Z" fill="currentColor" />
          <motion.g style={shouldReduceMotion ? undefined : { rotate: swordSwing }}>
            <path
              d="M84 8 L92 16 L58 62 L52 56 Z"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </motion.g>
        </svg>

        {!shouldReduceMotion &&
          CODE_GLYPHS.map((glyph) => (
            <CodeGlyphSpan key={glyph.id} glyph={glyph} scrollYProgress={scrollYProgress} />
          ))}
      </motion.div>
    </div>
  );
}
