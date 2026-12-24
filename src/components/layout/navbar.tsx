"use client";

/* Layout reference: 21st.dev "Floating Glassmorphic Navbar with Morphing Pill Indicator" (@themeocean, 45733) */
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { buttonClass, LiquidLabel } from "@/components/ui/button";
import { LogoMark } from "@/components/ui/logo";
import { CTA, navId, SITE } from "@/config/site";
import { DURATION, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

function useActiveSection() {
  const [active, setActive] = useState<string>(navId(SITE.nav[0]));
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SITE.nav.forEach((label) => {
      const el = document.getElementById(navId(label));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    if (y < 200) setHidden(false);
    else if (Math.abs(delta) > 4) setHidden(delta > 0);
  });

  return (
    <motion.header
      animate={{ y: hidden ? "-130%" : "0%" }}
      transition={{ duration: DURATION.base, ease: EASE.outExpo }}
      onFocusCapture={() => setHidden(false)}
      className="fixed inset-x-0 top-0 z-40 px-[var(--container-pad)] pt-3 sm:pt-4"
    >
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-full border border-line bg-bg/70 py-2 pr-2 pl-3 shadow-soft backdrop-blur-xl sm:pl-4"
      >
        <a
          href="#home"
          aria-label={`${SITE.name} home`}
          className="flex min-h-11 min-w-0 items-center gap-2 rounded-full sm:gap-2.5"
        >
          <LogoMark className="h-8 w-auto text-ink" />
          <span className="font-display text-[clamp(0.8rem,3.9vw,1.05rem)] font-extrabold tracking-tight lg:text-[0.9rem] xl:text-[1.05rem]">
            {SITE.name}
          </span>
        </a>
        <ul className="hidden items-center lg:flex">
          {SITE.nav.map((label) => {
            const id = navId(label);
            const on = id === active;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={on ? "location" : undefined}
                  className={cn(
                    "relative flex min-h-11 items-center rounded-full px-3 text-[0.88rem] font-semibold transition-colors duration-200 xl:px-4 xl:text-[0.92rem]",
                    on ? "text-ink" : "text-ink-muted hover:text-ink",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-primary-soft"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />
          <a
            href="#contact"
            data-liquid=""
            className={buttonClass(
              "outline",
              "hidden min-h-11 border-line px-4 py-2 whitespace-nowrap lg:inline-flex xl:px-5",
            )}
          >
            <span className="beam" aria-hidden="true" />
            <LiquidLabel>{CTA.short}</LiquidLabel>
          </a>
          <MobileMenu />
        </div>
      </nav>
    </motion.header>
  );
}
