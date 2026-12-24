"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { cancelFrame, frame, MotionConfig } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** Smooth scroll, driven by Motion's frame loop so both stay in step. Off for reduced motion. */
export function LenisProvider({ children }: { children: ReactNode }) {
  const ref = useRef<LenisRef>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const update = ({ timestamp }: { timestamp: number }) => ref.current?.lenis?.raf(timestamp);
    frame.update(update, true);
    return () => cancelFrame(update);
  }, [reduced]);

  return (
    <MotionConfig reducedMotion="user">
      {!reduced && (
        <ReactLenis
          root
          ref={ref}
          options={{ autoRaf: false, lerp: 0.1, smoothWheel: true, anchors: true }}
        />
      )}
      {children}
    </MotionConfig>
  );
}
