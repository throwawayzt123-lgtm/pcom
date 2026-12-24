"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { LogoMark } from "@/components/ui/logo";
import { SHOWCASE } from "@/config/site";
import { useScene } from "@/hooks/use-scene";
import { cn } from "@/lib/utils";

const ShowcaseScene = dynamic(() => import("@/components/three/showcase-scene"), { ssr: false });

/** The logo as a 3D chrome object, surrounded by a turning wall of work. Always dark. */
export function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const { show, active } = useScene(ref, "10%");
  return (
    <section
      ref={ref}
      aria-labelledby="showcase-title"
      className="dark relative h-[260svh] bg-bg text-ink motion-reduce:h-svh"
    >
      <div className="sticky top-0 isolate h-svh overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[repeating-linear-gradient(90deg,var(--line)_0_1px,transparent_1px_10vw)] opacity-50"
        />
        {/* Flat logo until the 3D one is drawn, and whenever 3D is not available */}
        <LogoMark
          className={cn(
            "absolute top-1/2 left-1/2 h-[32svh] -translate-1/2 transition-opacity duration-500",
            ready && show && "opacity-0",
          )}
        />
        <div aria-hidden="true" className="absolute inset-0">
          {show && <ShowcaseScene track={ref} active={active} onReady={() => setReady(true)} />}
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-bg via-bg/75 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 px-[var(--container-pad)] pb-8 md:flex-row md:items-end md:pb-10">
          <h2 id="showcase-title" className="display text-[clamp(1.6rem,4.6vw,4.25rem)] leading-[1.02]">
            {SHOWCASE.title.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h2>
          <p className="max-w-xs pr-16 text-sm text-ink-muted md:text-base">{SHOWCASE.text}</p>
        </div>
      </div>
    </section>
  );
}
