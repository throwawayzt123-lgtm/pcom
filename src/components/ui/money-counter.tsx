"use client";

import { useInView } from "motion/react";
import { Fragment, useEffect, useRef } from "react";
import { COUNTER } from "@/config/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { Icon } from "./button";

const STRIP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const START_TEXT = usd.format(COUNTER.start);

/** Shared by every counter on the page, so the hero and the final CTA agree. */
const ticker = { target: COUNTER.start, shown: COUNTER.start };

/** Odometer position of a digit column. A column only rolls while the one to its right goes 9 → 0. */
function digitOffset(value: number, place: number) {
  const unit = 10 ** place;
  const digit = Math.floor(value / unit) % 10;
  const rest = (value % unit) / unit;
  const threshold = 1 - 1 / unit;
  const roll = place === 0 ? value % 1 : rest > threshold ? (rest - threshold) * unit : 0;
  return digit + roll;
}

const W = 320;
const H = 56;
const POINTS = 36;

function sparkPath(points: number[]) {
  const min = points[0];
  const span = Math.max(points[points.length - 1] - min, 1);
  return points
    .map((p, i) => {
      const wobble = Math.sin(i * 1.7 + p * 0.002) * 3;
      const x = (i / (POINTS - 1)) * W;
      const y = H - 6 - ((p - min) / span) * (H - 16) + wobble;
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join("");
}

const INITIAL_POINTS = Array.from({ length: POINTS }, (_, i) => COUNTER.start - (POINTS - i) * 30);
const INITIAL_PATH = sparkPath(INITIAL_POINTS);

/**
 * Money counter. Writes straight to the DOM on each frame, so React never
 * re-renders. Stops when the tab is hidden, when off screen, and for reduced motion.
 */
export function MoneyCounter({ compact = false, className }: { compact?: boolean; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const digits = useRef<(HTMLSpanElement | null)[]>([]);
  const path = useRef<SVGPathElement>(null);
  const inView = useInView(root);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || reduced) return;
    const points = INITIAL_POINTS.map((p) => p - COUNTER.start + ticker.shown);
    let raf = 0;
    let last = performance.now();
    let nextSale = last;
    let nextPoint = last;

    const paint = () => {
      digits.current.forEach((el, place) => {
        if (el)
          el.style.transform = `translateY(${(-digitOffset(ticker.shown, place) / STRIP.length) * 100}%)`;
      });
    };
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (now >= nextSale) {
        ticker.target += 1 + Math.floor(Math.random() * 9);
        nextSale = now + 80 + Math.random() * 70;
      }
      ticker.shown += (ticker.target - ticker.shown) * (1 - Math.exp(-dt / 180));
      paint();
      if (now >= nextPoint) {
        points.push(ticker.shown);
        points.shift();
        path.current?.setAttribute("d", sparkPath(points));
        nextPoint = now + 260;
      }
      raf = requestAnimationFrame(tick);
    };
    const html = document.documentElement;
    const start = () => {
      cancelAnimationFrame(raf);
      // The intro covers the page, so there is nothing to see yet
      if (document.hidden || html.dataset.intro === "play") return;
      last = nextSale = nextPoint = performance.now();
      raf = requestAnimationFrame(tick);
    };
    start();
    const intro = new MutationObserver(start);
    if (html.dataset.intro) intro.observe(html, { attributeFilter: ["data-intro"] });
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", start);
      intro.disconnect();
    };
  }, [inView, reduced]);

  return (
    <div
      ref={root}
      className={cn(
        "relative rounded-lg border border-line bg-bg/75 shadow-soft backdrop-blur-xl",
        compact ? "px-6 py-5" : "p-5 sm:p-7",
        className,
      )}
    >
      <span className="sr-only">{COUNTER.staticValue}</span>
      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-ink-muted">{COUNTER.label}</span>
          <span className="relative inline-flex shrink-0 items-center gap-1 rounded-full bg-primary-soft px-2.5 py-1 text-xs font-bold text-positive">
            <Icon name="ri-arrow-up-line" />
            {COUNTER.badge}
          </span>
        </div>
        <div
          className={cn(
            "tnum mt-2 flex font-mono font-bold tracking-tight",
            compact ? "text-[clamp(1.9rem,8vw,2.75rem)]" : "text-[clamp(2.1rem,9.5vw,3.6rem)]",
            "leading-none",
          )}
        >
          {START_TEXT.split("").map((char, i) => {
            if (!/\d/.test(char)) return <span key={i}>{char}</span>;
            const place = START_TEXT.slice(i + 1).replace(/\D/g, "").length;
            return (
              <Fragment key={i}>
                <span className="inline-block h-[1em] overflow-hidden">
                  <span
                    ref={(el) => {
                      digits.current[place] = el;
                    }}
                    className="block"
                    style={{ transform: `translateY(${(-Number(char) / STRIP.length) * 100}%)` }}
                  >
                    {STRIP.map((n, k) => (
                      <span key={k} className="block h-[1em]">
                        {n}
                      </span>
                    ))}
                  </span>
                </span>
              </Fragment>
            );
          })}
        </div>
        {!compact && (
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="mt-4 h-12 w-full overflow-visible"
          >
            <path
              ref={path}
              d={INITIAL_PATH}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}
      </div>
      <p className="mt-3 text-xs text-ink-muted">{COUNTER.note}</p>
    </div>
  );
}
