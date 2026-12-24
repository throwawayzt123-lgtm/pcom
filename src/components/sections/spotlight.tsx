"use client";

import { motion, useMotionTemplate, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { useRichPointer } from "@/hooks/use-reduced-motion";

/** Aceternity spotlight pattern: a soft brand glow that follows the pointer over a dotted grid. */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useRichPointer();
  const x = useSpring(70, { stiffness: 60, damping: 20 });
  const y = useSpring(35, { stiffness: 60, damping: 20 });
  const background = useMotionTemplate`radial-gradient(42rem circle at ${x}% ${y}%, var(--primary-glow), transparent 68%)`;

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!rich || !parent) return;
    const move = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      x.set(((e.clientX - r.left) / r.width) * 100);
      y.set(((e.clientY - r.top) / r.height) * 100);
    };
    parent.addEventListener("pointermove", move, { passive: true });
    return () => parent.removeEventListener("pointermove", move);
  }, [rich, x, y]);

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 -z-10">
      <motion.div className="absolute inset-0 opacity-50" style={{ background }} />
      <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]" />
    </div>
  );
}
