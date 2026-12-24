"use client";

import { motion, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { useRichPointer } from "@/hooks/use-reduced-motion";

/** Motion Primitives "Magnetic" pattern: the child leans towards the pointer. */
export function Magnetic({ children, strength = 22 }: { children: ReactNode; strength?: number }) {
  const { x, y, handlers } = useMousePosition(useRichPointer());
  const tx = useTransform(x, (v) => v * strength);
  const ty = useTransform(y, (v) => v * strength);
  return (
    <motion.div className="inline-flex max-w-full" style={{ x: tx, y: ty }} {...handlers}>
      {children}
    </motion.div>
  );
}
