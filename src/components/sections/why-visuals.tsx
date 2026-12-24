"use client";

import { motion } from "motion/react";
import { EASE } from "@/lib/motion";

const LINE = "M0 118C40 112 60 84 100 88S160 104 200 66S270 44 300 38S350 22 400 8";
const viewport = { once: true, margin: "0px 0px -15% 0px" } as const;

export function DrawnChart() {
  return (
    <svg viewBox="0 0 400 130" preserveAspectRatio="none" className="absolute inset-x-0 top-8 h-36 w-full">
      <defs>
        <linearGradient id="ads-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0.32" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${LINE}V130H0Z`}
        fill="url(#ads-area)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewport}
        transition={{ duration: 0.8, delay: 0.7 }}
      />
      <motion.path
        d={LINE}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={viewport}
        transition={{ duration: 1.5, ease: EASE.inOutQuart }}
      />
    </svg>
  );
}

const WIDTHS = [0.92, 0.74, 0.58, 0.4];

/** Shape of a weekly report. Deliberately shows no figures, because none would be real. */
export function GrowingBars({ rows }: { rows: readonly string[] }) {
  return (
    <div className="absolute inset-x-6 top-7 grid gap-3">
      {rows.map((row, i) => (
        <div key={row} className="grid grid-cols-[5rem_1fr] items-center gap-3 text-sm text-ink-muted">
          {row}
          <span className="h-3 overflow-hidden rounded-full bg-line">
            <motion.span
              className="block h-full origin-left rounded-full bg-primary"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: WIDTHS[i] }}
              viewport={viewport}
              transition={{ duration: 1.1, delay: i * 0.1, ease: EASE.outExpo }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}
