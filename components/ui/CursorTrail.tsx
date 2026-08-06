"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, type MotionValue } from "framer-motion";
import { useEffect } from "react";

type TrailDotConfig = {
  id: string;
  size: number;
  opacity: number;
  stiffness: number;
  damping: number;
};

const TRAIL_DOTS: TrailDotConfig[] = [
  { id: "dot-1", size: 14, opacity: 0.7, stiffness: 500, damping: 40 },
  { id: "dot-2", size: 22, opacity: 0.4, stiffness: 220, damping: 30 },
  { id: "dot-3", size: 32, opacity: 0.2, stiffness: 120, damping: 24 },
];

function TrailDot({
  mouseX,
  mouseY,
  size,
  opacity,
  stiffness,
  damping,
}: {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
} & Omit<TrailDotConfig, "id">) {
  const x = useSpring(mouseX, { stiffness, damping });
  const y = useSpring(mouseY, { stiffness, damping });

  return (
    <motion.div
      data-testid="cursor-trail-dot"
      className="absolute rounded-full bg-accent"
      style={{ width: size, height: size, x, y, translateX: "-50%", translateY: "-50%", opacity }}
    />
  );
}

export function CursorTrail() {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    if (shouldReduceMotion) return;

    function handleMouseMove(event: MouseEvent) {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [shouldReduceMotion, mouseX, mouseY]);

  if (shouldReduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {TRAIL_DOTS.map((dot) => (
        <TrailDot key={dot.id} mouseX={mouseX} mouseY={mouseY} {...dot} />
      ))}
    </div>
  );
}
