"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ComponentType } from "react";
import {
  JavaScriptIcon,
  NextjsIcon,
  NodejsIcon,
  PostgresIcon,
  ReactIcon,
  TailwindIcon,
  TypeScriptIcon,
} from "@/components/ui/techIcons";

type TechToken = {
  id: string;
  Icon: ComponentType<{ size?: number }>;
  size: number;
  top: string;
  left?: string;
  right?: string;
  duration: number;
  delay: number;
};

const TECH_TOKENS: TechToken[] = [
  { id: "ts", Icon: TypeScriptIcon, size: 40, top: "6%", left: "2%", duration: 11, delay: 0 },
  { id: "js", Icon: JavaScriptIcon, size: 36, top: "84%", left: "6%", duration: 13, delay: 1.2 },
  { id: "react", Icon: ReactIcon, size: 44, top: "16%", right: "4%", duration: 12, delay: 0.6 },
  { id: "next", Icon: NextjsIcon, size: 38, top: "86%", right: "10%", duration: 10, delay: 1.8 },
  { id: "node", Icon: NodejsIcon, size: 38, top: "48%", left: "0%", duration: 14, delay: 2.4 },
  { id: "postgres", Icon: PostgresIcon, size: 38, top: "4%", right: "20%", duration: 9, delay: 0.3 },
  { id: "tailwind", Icon: TailwindIcon, size: 36, top: "62%", right: "-2%", duration: 12.5, delay: 1 },
];

export function FloatingTechBadges() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {TECH_TOKENS.map((token) => (
        <motion.div
          key={token.id}
          data-testid="floating-tech-badge"
          className="absolute flex items-center justify-center rounded-full border border-white/5 bg-surface/30 p-1.5 backdrop-blur-sm"
          style={{ top: token.top, left: token.left, right: token.right }}
          animate={shouldReduceMotion ? undefined : { y: [0, -14, 0] }}
          transition={{
            duration: token.duration,
            delay: token.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <token.Icon size={token.size} />
        </motion.div>
      ))}
    </div>
  );
}
