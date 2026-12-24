"use client";

import { AnimatePresence, motion, useInView, useScroll, useTransform } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/button";
import { MediaImage } from "@/components/ui/media-image";
import { COUNTER, PHONE_MOCK } from "@/config/site";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { useReducedMotion, useRichPointer } from "@/hooks/use-reduced-motion";
import { DURATION, EASE } from "@/lib/motion";

const HeroScene = dynamic(() => import("@/components/three/hero-scene"), { ssr: false });

function Phone() {
  return (
    <div className="relative aspect-[9/18.5] w-full rounded-[2.6rem] bg-device p-2.5 shadow-deep ring-1 ring-line">
      <div className="relative size-full overflow-hidden rounded-[2.1rem] bg-surface">
        <MediaImage
          media="heroPhone"
          preload
          fetchPriority="high"
          sizes="(min-width: 640px) 270px, 230px"
          decorative
        />
        <div className="absolute inset-0 bg-linear-to-t from-scrim via-transparent to-transparent" />
        <span className="absolute top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-full bg-device" />
        <span className="absolute top-12 left-4 flex items-center gap-1.5 rounded-full bg-scrim px-2.5 py-1 text-xs font-bold text-on-media">
          <span className="size-2 rounded-full bg-accent-pink" />
          {PHONE_MOCK.live}
        </span>
        <div className="absolute right-3 bottom-32 grid gap-4 text-2xl text-on-media">
          <Icon name="ri-heart-fill" />
          <Icon name="ri-chat-3-fill" />
          <Icon name="ri-share-forward-fill" />
        </div>
        <div className="absolute inset-x-3 bottom-4 text-on-media">
          <p className="mb-2 px-1 text-sm font-semibold">{PHONE_MOCK.caption}</p>
          <div className="flex items-center gap-2 rounded-md bg-bg p-2 text-ink">
            <span className="relative size-10 shrink-0 overflow-hidden rounded-sm">
              <MediaImage media="listing" sizes="40px" decorative />
            </span>
            <span className="min-w-0 flex-1 text-xs leading-tight">
              <span className="block truncate font-bold">{PHONE_MOCK.product}</span>
              <span className="text-ink-muted">{PHONE_MOCK.price}</span>
            </span>
            <span className="rounded-full bg-primary px-2.5 py-1.5 text-[0.7rem] font-bold text-on-primary">
              {PHONE_MOCK.action}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Decorative sale notifications that pop in one at a time. */
function OrderToast({ running }: { running: boolean }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setStep((s) => s + 1), 2600);
    return () => window.clearInterval(id);
  }, [running]);
  const toast = COUNTER.toasts[step % COUNTER.toasts.length];
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -18, scale: 0.94 }}
        transition={{ duration: DURATION.base, ease: EASE.outExpo }}
        className="flex w-max items-center gap-3 rounded-md border border-line bg-bg/90 py-2.5 pr-4 pl-2.5 shadow-soft backdrop-blur-xl"
      >
        <span className="grid size-9 place-items-center rounded-full bg-primary-soft text-lg text-primary-text">
          <Icon name={toast.icon} />
        </span>
        <span className="text-xs leading-snug">
          <span className="block font-bold">{toast.title}</span>
          <span className="text-ink-muted">{toast.detail}</span>
        </span>
      </motion.div>
    </AnimatePresence>
  );
}

export function HeroStage({ counter }: { counter: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useRichPointer();
  const reduced = useReducedMotion();
  const inView = useInView(ref);
  const [idle, setIdle] = useState(false);
  const { x, y, handlers } = useMousePosition(rich);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const tilt = useTransform(scrollYProgress, [0, 0.6], reduced ? [0, 0] : [12, 0]);
  const z = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 90]);
  const rotateX = useTransform(() => tilt.get() - y.get() * 14);
  const rotateY = useTransform(x, [-0.5, 0.5], [-20, 4]);
  const nearX = useTransform(x, [-0.5, 0.5], [22, -22]);
  const nearY = useTransform(y, [-0.5, 0.5], [14, -14]);

  // Load the 3D scene only on capable desktops, after everything important is done
  useEffect(() => {
    if (!rich) return;
    const id = window.setTimeout(() => setIdle(true), 3500);
    return () => window.clearTimeout(id);
  }, [rich]);

  return (
    <div ref={ref} {...handlers} className="relative mx-auto w-full max-w-[25rem] [perspective:1200px]">
      {rich && idle && (
        <div aria-hidden="true" className="absolute -inset-x-24 -inset-y-10 -z-10">
          <HeroScene active={inView} />
        </div>
      )}
      <div aria-hidden="true">
        <motion.div
          style={{ rotateX, rotateY, z }}
          className="mx-auto w-[14.5rem] [transform-style:preserve-3d] sm:w-[17rem] lg:mr-4"
        >
          <Phone />
        </motion.div>
        <motion.div
          style={{ x: nearX, y: nearY }}
          className="absolute top-[34%] left-0 sm:-left-4 lg:-left-12"
        >
          <OrderToast running={inView && !reduced} />
        </motion.div>
      </div>
      <motion.div style={{ x: nearX, y: nearY }} className="relative -mt-28 lg:-ml-4 xl:-ml-28">
        {counter}
      </motion.div>
    </div>
  );
}
