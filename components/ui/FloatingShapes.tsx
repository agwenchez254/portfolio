"use client";

import { motion, useReducedMotion } from "framer-motion";

type ShapeKind = "circle" | "square" | "triangle" | "hexagon";

type Shape = {
  id: string;
  kind: ShapeKind;
  size: number;
  top: string;
  left?: string;
  right?: string;
  duration: number;
  delay: number;
};

type GlowOrb = {
  id: string;
  size: number;
  top: string;
  left?: string;
  right?: string;
  color: string;
};

const GLOW_ORBS: GlowOrb[] = [
  { id: "glow-1", size: 420, top: "-12%", left: "-8%", color: "bg-accent/25" },
  { id: "glow-2", size: 360, top: "38%", right: "-12%", color: "bg-accent-2/20" },
  { id: "glow-3", size: 300, top: "68%", left: "22%", color: "bg-accent-3/20" },
];

const SHAPES: (Shape & { color: string })[] = [
  { id: "shape-1", kind: "circle", size: 120, top: "10%", left: "8%", duration: 9, delay: 0, color: "text-accent/60" },
  { id: "shape-2", kind: "square", size: 90, top: "62%", left: "18%", duration: 11, delay: 1.2, color: "text-accent-2/60" },
  { id: "shape-3", kind: "triangle", size: 110, top: "18%", right: "12%", duration: 13, delay: 0.4, color: "text-accent-3/60" },
  { id: "shape-4", kind: "hexagon", size: 96, top: "70%", right: "22%", duration: 10, delay: 1.8, color: "text-accent-2/60" },
  { id: "shape-5", kind: "circle", size: 54, top: "84%", left: "48%", duration: 8, delay: 2.4, color: "text-accent-3/60" },
  { id: "shape-6", kind: "square", size: 60, top: "6%", left: "46%", duration: 12, delay: 0.8, color: "text-accent/60" },
];

function ShapeOutline({ kind, size }: { kind: ShapeKind; size: number }) {
  if (kind === "circle") {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="3" />
      </svg>
    );
  }

  if (kind === "square") {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <rect
          x="10"
          y="10"
          width="80"
          height="80"
          stroke="currentColor"
          strokeWidth="3"
          transform="rotate(45 50 50)"
        />
      </svg>
    );
  }

  if (kind === "hexagon") {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <polygon
          points="50,4 93,27 93,73 50,96 7,73 7,27"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <polygon points="50,6 94,90 6,90" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function FloatingShapes() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {GLOW_ORBS.map((orb) => (
        <div
          key={orb.id}
          data-testid="floating-glow"
          className={`absolute rounded-full blur-3xl ${orb.color}`}
          style={{ width: orb.size, height: orb.size, top: orb.top, left: orb.left, right: orb.right }}
        />
      ))}

      {SHAPES.map((shape) => (
        <motion.div
          key={shape.id}
          data-testid="floating-shape"
          className={`absolute drop-shadow-[0_0_18px_rgba(168,85,247,0.45)] ${shape.color}`}
          style={{ top: shape.top, left: shape.left, right: shape.right }}
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -32, 0], rotate: [0, 18, 0], scale: [1, 1.08, 1] }
          }
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ShapeOutline kind={shape.kind} size={shape.size} />
        </motion.div>
      ))}
    </div>
  );
}
