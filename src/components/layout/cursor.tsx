"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useRichPointer } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

/** Dot + lagging ring that accompany the native cursor. Add data-cursor="View" to label an element. */
export function Cursor() {
  const enabled = useRichPointer();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target instanceof Element ? e.target : null;
      setLabel(target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "");
      setActive(!!target?.closest("a,button,[role=button],label"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      <motion.div
        style={{ x, y }}
        className="absolute -top-[3px] -left-[3px] size-1.5 rounded-full bg-primary"
      />
      <motion.div style={{ x: ringX, y: ringY }} className="absolute top-0 left-0">
        <div
          className={cn(
            "grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-primary text-xs font-bold transition-[width,height,background-color] duration-300 ease-expo",
            label ? "size-20 bg-primary text-on-primary" : active ? "size-14 bg-primary-soft" : "size-9",
          )}
        >
          {label}
        </div>
      </motion.div>
    </div>
  );
}
