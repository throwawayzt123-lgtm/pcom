"use client";

import { useInView } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const LAHORE: [number, number] = [31.52, 74.36];
const PAKISTAN: [number, number][] = [LAHORE, [24.86, 67.0], [33.68, 73.05], [30.18, 66.98]];
const FACING_PAKISTAN = 3.45;

/** Any CSS colour → [r, g, b] in 0–1, as cobe expects. */
function tokenRgb(name: string): [number, number, number] {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!ctx) return [0, 0, 0];
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

/** Magic UI globe pattern (cobe), swaying around Pakistan. Runs only while visible. */
export function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const inView = useInView(canvas, { margin: "100px" });
  const reduced = useReducedMotion();
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const el = canvas.current;
    if (!el || !inView) return;
    const dark = resolvedTheme === "dark";
    const primary = tokenRgb("--brand-primary");
    let t = 0;
    const size = 380;
    const dpr = Math.min(window.devicePixelRatio, 2);
    let globe: { destroy: () => void } | undefined;
    let cancelled = false;
    void import("cobe").then(({ default: createGlobe }) => {
      if (cancelled) return;
      globe = createGlobe(el, {
        devicePixelRatio: dpr,
        width: size * dpr,
        height: size * dpr,
        phi: FACING_PAKISTAN,
        theta: 0.35,
        dark: dark ? 1 : 0,
        diffuse: 1.2,
        mapSamples: 12000,
        mapBrightness: dark ? 5 : 6,
        baseColor: dark ? [0.25, 0.32, 0.38] : [1, 1, 1],
        markerColor: primary,
        glowColor: dark ? [0.08, 0.14, 0.18] : [0.92, 0.96, 0.98],
        markers: PAKISTAN.map((location, i) => ({ location, size: i === 0 ? 0.13 : 0.07 })),
        onRender: (state) => {
          if (!reduced) t += 0.005;
          state.phi = FACING_PAKISTAN + Math.sin(t) * 0.5;
        },
      });
    });
    return () => {
      cancelled = true;
      globe?.destroy();
    };
  }, [inView, reduced, resolvedTheme]);

  return (
    <div className="absolute inset-x-0 top-0 h-52 overflow-hidden [mask-image:linear-gradient(black_60%,transparent)]">
      <canvas ref={canvas} className="absolute -top-2 left-1/2 size-[380px] -translate-x-1/2" />
    </div>
  );
}
