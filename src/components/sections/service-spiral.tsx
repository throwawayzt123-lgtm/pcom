"use client";

import { useLenis } from "lenis/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section-heading";
import { SERVICES, SERVICES_INTRO } from "@/config/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

const SpiralScene = dynamic(() => import("@/components/three/spiral-scene"), { ssr: false });

const total = SERVICES.length;
const pad = (n: number) => String(n).padStart(2, "0");

function Tags({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full bg-surface-2 px-3.5 py-1.5 font-mono text-xs text-ink">
          {tag}
        </li>
      ))}
    </ul>
  );
}

/** Services as a 3D spiral of curved cards. Always dark, in both themes. */
export function ServiceSpiral() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const [card, setCard] = useState(0);
  const [near, setNear] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [flat, setFlat] = useState(false);
  const service = SERVICES[card];

  // Load the 3D scene one screen ahead, and pause it whenever it is out of sight
  useEffect(() => {
    const section = ref.current;
    if (!section || reduced) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setNear(entry.isIntersecting);
        if (!entry.isIntersecting) return;
        if (document.createElement("canvas").getContext("webgl2")) setMounted(true);
        else setFlat(true);
      },
      { rootMargin: "80% 0px" },
    );
    io.observe(section);
    return () => io.disconnect();
  }, [reduced]);

  const goTo = (index: number) => {
    const section = ref.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const y = top + ((section.offsetHeight - window.innerHeight) * index) / (total - 1);
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y });
  };

  return (
    <section
      ref={ref}
      id="services"
      tabIndex={-1}
      aria-labelledby="services-title"
      data-flat={flat || undefined}
      style={{ "--cards": total } as CSSProperties}
      className="spiral dark relative bg-bg text-ink"
    >
      <h2 id="services-title" className="sr-only">
        {SERVICES_INTRO.eyebrow}: {SERVICES_INTRO.title.join(" ")}
      </h2>

      <div className="spiral-stage sticky top-0 isolate h-svh overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0">
          {mounted && !reduced && <SpiralScene track={ref} active={near} onCard={setCard} />}
        </div>

        <p
          aria-hidden="true"
          className="spiral-title display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center leading-none whitespace-nowrap text-on-media mix-blend-difference"
        >
          <span key={card} className="spiral-swap inline-block">
            {service.short}
          </span>
        </p>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-bg via-bg/80 to-transparent lg:hidden"
        />

        <Container className="pointer-events-none absolute inset-0 flex flex-col justify-between pt-28 pb-8 md:pb-10">
          <div className="flex items-start justify-between gap-4">
            <Eyebrow>{SERVICES_INTRO.eyebrow}</Eyebrow>
            <p aria-hidden="true" className="tnum font-mono text-sm whitespace-nowrap text-ink-muted">
              {SERVICES_INTRO.counter} {pad(card + 1)} / {pad(total)}
            </p>
          </div>
          <div aria-live="polite" className="max-w-[17rem] pr-14 md:pr-0 lg:max-w-xs">
            <div key={card} className="spiral-swap grid gap-4">
              <h3 className="text-base leading-snug font-bold">{service.title}</h3>
              <p className="text-sm text-ink-muted">{service.desc}</p>
              <Tags tags={service.tags} />
            </div>
          </div>
        </Container>

        <ol className="absolute top-1/2 right-[var(--gutter)] hidden -translate-y-1/2 justify-items-end lg:grid">
          {SERVICES.map((s, i) => (
            <li key={s.short}>
              <button
                type="button"
                aria-label={`${SERVICES_INTRO.show} ${s.title}`}
                aria-current={i === card || undefined}
                onClick={() => goTo(i)}
                className={cn(
                  "flex min-h-8 cursor-pointer items-center gap-3 font-mono text-sm uppercase transition-colors",
                  i === card ? "text-ink" : "text-ink-muted hover:text-primary",
                )}
              >
                <span className="tnum">{pad(i + 1)}</span>
                {s.short}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <Container className="spiral-flat py-[var(--section-y)]">
        <Eyebrow className="mb-5">{SERVICES_INTRO.eyebrow}</Eyebrow>
        <p aria-hidden="true" className="display mb-12 text-h2">
          {SERVICES_INTRO.title.join(" ")}
        </p>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.art} className="grid content-start gap-4">
              <Image src={s.art} alt="" width={1024} height={800} unoptimized className="w-full rounded-lg" />
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="text-ink-muted">{s.desc}</p>
              <Tags tags={s.tags} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
