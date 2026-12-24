import type { Variants } from "motion/react";

/** Mirrors the --ease-* and --dur-* tokens in globals.css. */
export const EASE = {
  outExpo: [0.16, 1, 0.3, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
} as const;

export const DURATION = { fast: 0.2, base: 0.5, slow: 0.9 } as const;
export const STAGGER = 0.08;
export const SPRING = { stiffness: 110, damping: 18, mass: 0.7 } as const;

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE.outExpo } },
};

export const maskReveal: Variants = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: DURATION.slow, ease: EASE.outExpo } },
};
