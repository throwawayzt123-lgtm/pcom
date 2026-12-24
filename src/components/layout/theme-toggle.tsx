"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useRef } from "react";
import { flushSync } from "react-dom";
import { Icon } from "@/components/ui/button";
import { useHydrated } from "@/hooks/use-hydrated";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { DURATION, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const dark = hydrated && resolvedTheme === "dark";

  const toggle = async () => {
    const next = dark ? "light" : "dark";
    const el = ref.current;
    const html = document.documentElement;
    // Colours must change at once, or the reveal would show them halfway through a fade
    html.classList.add("theme-switching");
    const settle = () =>
      requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove("theme-switching")));
    if (!el || reduced || typeof document.startViewTransition !== "function") {
      setTheme(next);
      settle();
      return;
    }
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
      // next-themes updates the class in an effect; set it now so the snapshot is correct
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.classList.toggle("light", next === "light");
    });
    try {
      await transition.ready;
      settle();
    } catch {
      settle();
      return; // transition skipped by the browser; the theme has still changed
    }
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      {
        duration: 700,
        easing: `cubic-bezier(${EASE.inOutQuart.join(",")})`,
        pseudoElement: "::view-transition-new(root)",
      },
    );
  };

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={toggle}
      className={cn(
        "inline-flex h-11 w-[4.5rem] shrink-0 items-center rounded-full border border-field-line bg-surface p-1",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-[2.1rem] place-items-center rounded-full bg-primary text-lg text-on-primary transition-transform duration-500 ease-expo",
          dark && "translate-x-[1.75rem]",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={dark ? "moon" : "sun"}
            initial={{ rotate: -90, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            exit={{ rotate: 90, scale: 0 }}
            transition={{ duration: DURATION.fast }}
            className="grid"
          >
            <Icon name={dark ? "ri-moon-clear-line" : "ri-sun-line"} />
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
