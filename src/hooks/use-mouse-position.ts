"use client";

import { useSpring, useMotionValue } from "motion/react";
import type { PointerEvent } from "react";
import { SPRING } from "@/lib/motion";

/** Sprung pointer position inside an element, from -0.5 to 0.5 on each axis. */
export function useMousePosition(enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!enabled || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };
  return { x, y, handlers: { onPointerMove, onPointerLeave } };
}
