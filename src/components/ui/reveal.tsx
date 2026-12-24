"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode } from "react";

/* One observer for the whole page. The motion itself is CSS (see "Reveal on scroll" in globals.css),
   which keeps start-up fast on phones and leaves everything visible without JavaScript. */
let observer: IntersectionObserver | undefined;

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    observer ??= new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.shown = "";
          observer?.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(el);
    return () => observer?.unobserve(el);
  }, []);
  return ref;
}

type DivProps = ComponentPropsWithoutRef<"div">;

/** Fades up on its own, or in turn as a direct child of <Stagger>. */
export function Reveal({ inherit, ...props }: DivProps & { inherit?: boolean }) {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={inherit ? undefined : ref} data-reveal={inherit ? "item" : "up"} {...props} />;
}

export function Stagger(props: DivProps) {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} data-stagger="" {...props} />;
}

/** Image wrapper that wipes open from the bottom. The outer box is what gets observed. */
export function ClipReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} data-clip="" className={className}>
      <div className="relative size-full">{children}</div>
    </div>
  );
}
