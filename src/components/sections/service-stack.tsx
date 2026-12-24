"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Icon } from "@/components/ui/button";
import { MediaImage } from "@/components/ui/media-image";
import { SERVICES } from "@/config/site";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type CardProps = { index: number; progress: MotionValue<number>; tilt: boolean; still: boolean };

const total = SERVICES.length;
const pad = (n: number) => String(n).padStart(2, "0");

function ServiceCard({ index, progress, tilt, still }: CardProps) {
  const s = SERVICES[index];
  const last = index === total - 1;
  // The next card slides over this one between these two points of the stack's scroll
  const range = [index / (total - 1), (index + 1) / (total - 1)];
  const flat = still || last;
  const scale = useTransform(progress, range, flat ? [1, 1] : [1, 0.92]);
  const rotateX = useTransform(progress, range, flat || !tilt ? [0, 0] : [0, -8]);
  const shade = useTransform(progress, range, flat ? [0, 0] : [0, 0.45]);

  return (
    <li
      className="sticky mb-6 [perspective:1400px] motion-reduce:static"
      style={{ top: `calc(5.75rem + ${index * 6}px)` }}
    >
      <motion.article
        style={{ scale, rotateX }}
        className="relative grid min-h-[27rem] origin-top overflow-hidden rounded-lg border border-line bg-bg shadow-soft md:h-[min(34rem,calc(100svh-10rem))] md:min-h-0 md:grid-cols-[1.1fr_1fr]"
      >
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-10">
          <div className="flex items-start justify-between">
            <span className="grid size-14 place-items-center rounded-full bg-primary-soft text-2xl text-primary-text sm:size-16 sm:text-3xl">
              <Icon name={s.icon} />
            </span>
            <span className="tnum font-mono text-sm text-ink-muted">
              {pad(index + 1)}/{pad(total)}
            </span>
          </div>
          <div>
            <h3 className="display text-h3 leading-[1.05] tracking-[-0.03em]">{s.title}</h3>
            <p className="mt-3 max-w-md text-ink-muted">{s.desc}</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-on-primary">
              <Icon name="ri-arrow-right-up-line" />
              {s.metric}
            </p>
          </div>
        </div>
        <div className="relative min-h-40 md:min-h-0">
          <MediaImage media={s.image} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
        <motion.span
          aria-hidden="true"
          style={{ opacity: shade }}
          className="pointer-events-none absolute inset-0 bg-bg"
        />
      </motion.article>
    </li>
  );
}

export function ServiceStack() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.12", "end end"] });
  return (
    <ol ref={ref} className="relative">
      {SERVICES.map((s, i) => (
        <ServiceCard key={s.title} index={i} progress={scrollYProgress} tilt={desktop} still={reduced} />
      ))}
    </ol>
  );
}
