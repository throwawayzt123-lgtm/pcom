"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** Words go from 20% to 100% opacity as the paragraph scrolls through the viewport. */
export function TextReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");

  // One listener sets every word, instead of one animated component per word
  const paint = (progress: number) => {
    const spans = line.current?.children;
    if (!spans) return;
    for (let i = 0; i < spans.length; i++) {
      const lit = reduced ? 1 : Math.min(Math.max(progress * spans.length - i, 0), 1);
      (spans[i] as HTMLElement).style.opacity = String(0.2 + lit * 0.8);
    }
  };
  useMotionValueEvent(scrollYProgress, "change", paint);
  useEffect(() => paint(scrollYProgress.get()));

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span ref={line} aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>{w} </span>
        ))}
      </span>
    </p>
  );
}
