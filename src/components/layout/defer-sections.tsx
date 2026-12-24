"use client";

import { useLenis } from "lenis/react";
import { useEffect, useEffectEvent } from "react";

const INTERACTIONS = ["wheel", "touchstart", "pointerdown", "keydown", "scroll"] as const;

/**
 * Sections below the fold are not laid out while the page starts (see "Startup" in globals.css).
 * Once it has loaded they are released one per idle moment, or all at once if the visitor acts first.
 */
export function DeferSections() {
  const lenis = useLenis();
  const remeasure = useEffectEvent(() => {
    lenis?.resize(); // at once: a menu click may be about to scroll
    window.dispatchEvent(new Event("resize"));
  });

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.defer === undefined) return;
    const queue = [...document.querySelectorAll<HTMLElement>("main > section, footer")];
    let timer = 0;

    const stop = () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", next);
      INTERACTIONS.forEach((type) => window.removeEventListener(type, finish, true));
    };
    const finish = () => {
      stop();
      delete html.dataset.defer;
      remeasure(); // section positions are now final
    };
    const next = () => {
      const section = queue.shift();
      if (!section) return finish();
      section.dataset.ready = "";
      timer = window.setTimeout(next, 120);
    };

    INTERACTIONS.forEach((type) => window.addEventListener(type, finish, { capture: true, passive: true }));
    if (location.hash) {
      // A link was followed before this script ran, using placeholder heights: land on it properly
      finish();
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else if (document.readyState === "complete") next();
    else window.addEventListener("load", next, { once: true });
    return stop;
  }, []);
  return null;
}
