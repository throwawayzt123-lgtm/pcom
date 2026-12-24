"use client";

/* Layout references: 21st.dev "Product Timeline" (@hyperiux, 26930) for the horizontal track,
   "Timeline" (@my, 50298) for the vertical mobile version. */
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PROCESS, PROCESS_INTRO } from "@/config/site";

/** Pinned: vertical scroll moves the track sideways. Tablet and desktop. */
function HorizontalTrack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => `calc(${p} * (100vw - 100%))`);
  return (
    <div ref={ref} className="relative hidden h-[400vh] md:motion-safe:block">
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-[6vh] overflow-hidden pt-20">
        <Container>
          <SectionHeading
            eyebrow={PROCESS_INTRO.eyebrow}
            title={PROCESS_INTRO.title}
            className="[&_h2]:text-[clamp(2.4rem,min(6vw,11vh),5.5rem)]"
          />
        </Container>
        <motion.ol style={{ x }} className="relative flex w-max pl-[var(--gutter)]">
          <li aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line">
            <motion.span
              style={{ scaleX: scrollYProgress }}
              className="absolute inset-x-0 -top-px h-[3px] origin-left bg-primary"
            />
          </li>
          {PROCESS.map((p) => (
            <li key={p.step} className="relative w-[min(38rem,58vw)] shrink-0 pt-10 pr-12">
              <span
                aria-hidden="true"
                className="absolute -top-2 left-0 size-4 rounded-full border-4 border-bg bg-primary"
              />
              <span
                aria-hidden="true"
                className="display text-outline block text-[min(15rem,30vh)] leading-[0.85]"
              >
                {p.step}
              </span>
              <h3 className="display mt-6 text-h3 tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-3 max-w-sm text-ink-muted">{p.desc}</p>
            </li>
          ))}
        </motion.ol>
      </div>
    </div>
  );
}

/** Phones and reduced motion: a vertical list with a line that draws as you scroll. */
function VerticalTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  return (
    <Container className="py-[var(--section-y)] md:motion-safe:hidden">
      <SectionHeading eyebrow={PROCESS_INTRO.eyebrow} title={PROCESS_INTRO.title} className="mb-12" />
      <ol ref={ref} className="relative pl-9">
        <li aria-hidden="true" className="absolute inset-y-2 left-[7px] w-0.5 bg-line">
          <motion.span
            style={{ scaleY: scrollYProgress }}
            className="absolute inset-0 origin-top bg-primary motion-reduce:hidden"
          />
        </li>
        {PROCESS.map((p) => (
          <li key={p.step} className="relative pb-12 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-9 size-4 rounded-full border-4 border-bg bg-primary"
            />
            <Reveal>
              <span aria-hidden="true" className="font-mono text-sm font-bold text-primary-text">
                {p.step}
              </span>
              <h3 className="display mt-1 text-h3 tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-3 text-ink-muted">{p.desc}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Container>
  );
}

export function Process() {
  return (
    <section id="process" tabIndex={-1} aria-label={PROCESS_INTRO.eyebrow} className="relative">
      <HorizontalTrack />
      <VerticalTimeline />
    </section>
  );
}
