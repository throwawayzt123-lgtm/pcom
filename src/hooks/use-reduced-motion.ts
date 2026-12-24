"use client";

import { useMediaQuery } from "./use-media-query";

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/** Mouse-driven effects: a real pointer, a desktop-size screen, motion allowed. */
export const useRichPointer = () =>
  useMediaQuery(
    "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  );
