"use client";

import { useEffect, useRef, useState } from "react";

export function MouseSpotlight() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    function handleMouseMove(event: MouseEvent) {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const withinBounds =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      setPosition(withinBounds ? { x: event.clientX - rect.left, y: event.clientY - rect.top } : null);
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {position ? (
        <div
          data-testid="mouse-spotlight"
          className="absolute h-[420px] w-[420px] rounded-full opacity-70 blur-3xl"
          style={{
            left: position.x,
            top: position.y,
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 35%, transparent), transparent 70%)",
          }}
        />
      ) : null}
    </div>
  );
}
