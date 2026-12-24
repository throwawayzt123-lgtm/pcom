"use client";

import { motion, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { useRichPointer } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

/** Aceternity 3D card pattern: tilts to the pointer. Children can use translateZ. */
export function TiltCard({
  children,
  className,
  max = 9,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const { x, y, handlers } = useMousePosition(useRichPointer());
  const rotateY = useTransform(x, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(y, [-0.5, 0.5], [max, -max]);
  return (
    <div className="h-full [perspective:1200px]" {...handlers}>
      <motion.div
        style={{ rotateX, rotateY }}
        className={cn("h-full [transform-style:preserve-3d]", className)}
      >
        {children}
      </motion.div>
    </div>
  );
}
