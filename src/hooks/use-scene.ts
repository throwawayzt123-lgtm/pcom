"use client";

import { useEffect, useState, type RefObject } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * When a section may run its 3D scene: loaded once it is close, paused whenever it is out of sight,
 * never under reduced motion. `unsupported` is true when the browser has no WebGL.
 */
export function useScene(ref: RefObject<HTMLElement | null>, margin: string) {
  const reduced = useReducedMotion();
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => {
    const section = ref.current;
    if (!section || reduced) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setNear(entry.isIntersecting);
        if (!entry.isIntersecting) return;
        if (document.createElement("canvas").getContext("webgl2")) setLoaded(true);
        else setUnsupported(true);
      },
      { rootMargin: `${margin} 0px` },
    );
    io.observe(section);
    return () => io.disconnect();
  }, [ref, margin, reduced]);

  return { show: loaded && !reduced, active: near, unsupported };
}
