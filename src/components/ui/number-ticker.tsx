"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { EASE } from "@/lib/motion";

type Props = { value: number; prefix?: string; suffix?: string; decimals?: number };

const format = (n: number, d: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

/** Magic UI number ticker pattern. The server renders the final value, so it is right without JS. */
export function NumberTicker({ value, prefix = "", suffix = "", decimals = 0 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const final = format(value, decimals);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.textContent = final;
      return;
    }
    if (!inView) {
      el.textContent = format(0, decimals);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: EASE.outExpo,
      onUpdate: (v) => {
        el.textContent = format(v, decimals);
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, decimals, final]);

  return (
    <span className="tnum">
      <span className="sr-only">{`${prefix}${final}${suffix}`}</span>
      <span aria-hidden="true">
        {prefix}
        <span ref={ref}>{final}</span>
        {suffix}
      </span>
    </span>
  );
}
