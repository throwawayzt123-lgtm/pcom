"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SITE } from "@/config/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const text = {
  x: 0,
  y: 112,
  textLength: 1000,
  lengthAdjust: "spacingAndGlyphs",
  fontSize: 128,
  className: "font-display font-extrabold",
} as const;

/** Outlined wordmark that fills with the brand colour as the page reaches its end. */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const clipPath = useTransform(scrollYProgress, (p) =>
    reduced ? "inset(0%)" : `inset(0% ${(1 - p) * 100}% 0% 0%)`,
  );
  const word = SITE.name.toUpperCase();
  return (
    <div ref={ref} aria-hidden="true" className="relative">
      <svg viewBox="-4 0 1008 130" className="block w-full">
        <text
          {...text}
          fill="var(--surface)"
          stroke="var(--field-line)"
          strokeWidth="2.4"
          paintOrder="stroke"
        >
          {word}
        </text>
      </svg>
      <motion.svg viewBox="-4 0 1008 130" className="absolute inset-0 w-full" style={{ clipPath }}>
        <text {...text} fill="var(--primary)">
          {word}
        </text>
      </motion.svg>
    </div>
  );
}
