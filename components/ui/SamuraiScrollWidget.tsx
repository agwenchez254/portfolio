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

  const rotateY = useTransform(scrollYProgress, [0, 1], [-26, 26]);
  const swordSwing = useTransform(scrollYProgress, [0, 0.06, 0.14, 1], [-14, 14, -6, 6]);

  return (
    <div
      data-testid="samurai-scroll-widget"
      aria-hidden="true"
      className="pointer-events-none fixed bottom-6 right-4 z-40 hidden sm:block md:bottom-8 md:right-8"
      style={{ perspective: 800 }}
    >
      <motion.div
        className="relative h-24 w-24 md:h-32 md:w-32"
        animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="h-full w-full opacity-90 drop-shadow-[0_0_16px_var(--color-accent)]"
          style={shouldReduceMotion ? undefined : { rotateY, transformStyle: "preserve-3d" }}
        >
          <svg viewBox="0 0 100 140" className="h-full w-full">
            <defs>
              <linearGradient id="samurai-robe" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1f2937" />
                <stop offset="100%" stopColor="#0b0f19" />
              </linearGradient>
              <linearGradient id="samurai-blade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--color-accent-3)" />
                <stop offset="100%" stopColor="var(--color-accent)" />
              </linearGradient>
            </defs>

            <path d="M28 18 Q50 2 72 18 L67 27 Q50 15 33 27 Z" fill="#111827" stroke="var(--color-accent)" strokeWidth="1.2" />
            <rect x="47" y="2" width="6" height="14" rx="2" fill="var(--color-accent)" />
            <circle cx="50" cy="31" r="13" fill="#1f2937" stroke="var(--color-accent)" strokeWidth="1" />
            <rect x="42" y="30" width="16" height="3" rx="1.5" fill="var(--color-accent)" opacity="0.85" />
            <path d="M32 44 L68 44 L80 132 L20 132 Z" fill="url(#samurai-robe)" stroke="rgba(255,255,255,0.08)" />
            <rect x="28" y="82" width="44" height="7" rx="2" fill="url(#samurai-blade)" />
            <path
              d="M40 92 L36 130 M50 92 L50 130 M60 92 L64 130"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1.5"
              fill="none"
            />
            <path d="M60 50 L80 32 L87 38 L69 58 Z" fill="#1f2937" stroke="var(--color-accent)" strokeWidth="1" />

            <motion.g style={shouldReduceMotion ? undefined : { rotate: swordSwing }}>
              <path
                d="M85 6 L94 14 L58 62 L50 55 Z"
                fill="url(#samurai-blade)"
                stroke="#ffffff"
                strokeWidth="0.5"
                strokeLinejoin="round"
              />
              <rect x="46" y="52" width="12" height="5" rx="2" fill="#1f2937" transform="rotate(45 52 54)" />
              <motion.path
                d="M85 6 L94 14 L58 62 L50 55 Z"
                fill="rgba(255,255,255,0.9)"
                animate={shouldReduceMotion ? undefined : { opacity: [0, 0, 0.6, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
              />
            </motion.g>
          </svg>
        </motion.div>

        {!shouldReduceMotion &&
          CODE_GLYPHS.map((glyph) => (
            <CodeGlyphSpan key={glyph.id} glyph={glyph} scrollYProgress={scrollYProgress} />
          ))}
      </motion.div>
    </div>
  );
}
