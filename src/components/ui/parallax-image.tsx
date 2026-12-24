"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { MediaKey } from "@/config/media";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { MediaImage } from "./media-image";
import { ClipReveal } from "./reveal";

type Props = { media: MediaKey; sizes: string; speed?: number; className?: string };

/** `speed` is how far (in %) the image drifts each way while it crosses the screen. */
export function ParallaxImage({ media, sizes, speed = 10, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : [`-${speed}%`, `${speed}%`]);
  return (
    <div ref={ref} className={cn("relative", className)}>
      <ClipReveal className="size-full">
        <div className="absolute inset-0 overflow-hidden rounded-lg bg-surface">
          <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[14%]">
            <MediaImage media={media} sizes={sizes} />
          </motion.div>
        </div>
      </ClipReveal>
    </div>
  );
}
