"use client";

import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import { LogoMark } from "@/components/ui/logo";
import { LogoCutout, setCutout } from "@/components/ui/logo-cutout";
import { SITE } from "@/config/site";
import { EASE } from "@/lib/motion";

/**
 * Runs before first paint. Plays the intro on every page load, but never under
 * reduced motion. The timer is a safety net in case the app script fails to load.
 */
export const INTRO_SCRIPT = `if(!location.hash)document.documentElement.dataset.defer="";(function(d){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.dataset.intro="play";setTimeout(function(){if(d.dataset.intro!=="done")d.dataset.intro="done"},7000)}catch(e){}})(document.documentElement)`;

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const hole = useRef<SVGGElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "play") return;
    let cancelled = false;
    const running: { stop: () => void }[] = [];

    const play = async () => {
      const counter = animate(0, 100, {
        duration: 1.3, // long enough to read the name
        ease: "easeInOut",
        onUpdate: (v) => {
          if (count.current) count.current.textContent = `${Math.round(v)}%`;
        },
      });
      running.push(counter);
      await counter;
      if (cancelled) return;
      const mark = root.current?.querySelectorAll("[data-mark]");
      if (mark?.length) running.push(animate(mark, { opacity: 0 }, { duration: 0.3 }));
      const zoom = animate(0, 1, {
        duration: 1.4,
        ease: EASE.inOutQuart,
        onUpdate: (v) => {
          setCutout(hole.current, v);
          if (v > 0.45 && html.dataset.intro === "play") html.dataset.intro = "reveal";
        },
      });
      running.push(zoom);
      await zoom;
      if (!cancelled) html.dataset.intro = "done";
    };
    void play();
    return () => {
      cancelled = true;
      running.forEach((r) => r.stop());
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="preloader fixed inset-0 z-[80] text-device">
      <LogoCutout ref={hole} className="absolute inset-0 size-full" />
      {/* Sits exactly over the hole until the count finishes */}
      <svg
        data-mark
        viewBox="-50 -50 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full text-on-media"
      >
        <rect x="-50" y="-50" width="100" height="100" fill="var(--device)" />
        <svg x={-65 * 0.17} y={-84.3 * 0.17} width={131 * 0.17} height={164 * 0.17}>
          <LogoMark />
        </svg>
      </svg>
      {/* Name melts into view (adapted from the MorphText component supplied by the client) */}
      <svg className="absolute size-0">
        <filter id="morph-goo">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -9" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </svg>
      <div data-mark className="morph text-on-media">
        <span className="morph-name">{SITE.name}</span>
      </div>
      <span
        ref={count}
        className="tnum absolute right-6 bottom-6 font-mono text-4xl font-bold text-on-media mix-blend-difference"
      >
        0%
      </span>
    </div>
  );
}
