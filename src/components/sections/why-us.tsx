/* Layout reference: 21st.dev "Bento Features" (Caliper UI, 47377) */
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/ui/button";
import { Globe } from "@/components/ui/globe";
import { LogoMark } from "@/components/ui/logo";
import { MediaImage } from "@/components/ui/media-image";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { WHY } from "@/config/site";
import { cn } from "@/lib/utils";
import { DrawnChart, GrowingBars } from "./why-visuals";

const ORBIT = [
  { icon: "ri-user-smile-line", radius: "5.2rem", from: "0deg", duration: "24s" },
  { icon: "ri-camera-line", radius: "5.2rem", from: "120deg", duration: "24s" },
  { icon: "ri-heart-line", radius: "5.2rem", from: "240deg", duration: "24s" },
  { icon: "ri-user-star-line", radius: "8.6rem", from: "45deg", duration: "38s" },
  { icon: "ri-movie-2-line", radius: "8.6rem", from: "135deg", duration: "38s" },
  { icon: "ri-shopping-bag-3-line", radius: "8.6rem", from: "225deg", duration: "38s" },
  { icon: "ri-user-heart-line", radius: "8.6rem", from: "315deg", duration: "38s" },
];

type TileProps = { title: string; desc: string; children: ReactNode; className?: string; onMedia?: boolean };

function Tile({ title, desc, children, className, onMedia }: TileProps) {
  return (
    <Reveal
      className={cn(
        "relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-lg border border-line bg-surface p-6 sm:p-7",
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {children}
      </div>
      <h3 className={cn("text-xl font-bold", onMedia && "text-on-media")}>{title}</h3>
      <p className={cn("mt-1.5 max-w-sm text-base", onMedia ? "text-on-media" : "text-ink-muted")}>{desc}</p>
    </Reveal>
  );
}

export function WhyUs() {
  return (
    <Section id="why" eyebrow={WHY.eyebrow} title={WHY.title}>
      <div className="grid gap-4 md:grid-cols-6">
        <Tile {...WHY.creators} className="min-h-[29rem] md:col-span-3">
          <div className="absolute inset-x-0 top-0 h-[20rem] overflow-hidden [mask-image:linear-gradient(black_75%,transparent)]">
            <div className="absolute top-1/2 left-1/2">
              {["10.4rem", "17.2rem"].map((size) => (
                <span
                  key={size}
                  style={{ width: size, height: size }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line"
                />
              ))}
              <LogoMark className="absolute h-14 w-auto -translate-x-1/2 -translate-y-1/2 text-ink" />
              {ORBIT.map((o) => (
                <span
                  key={o.icon}
                  style={
                    {
                      "--orbit-radius": o.radius,
                      "--orbit-from": o.from,
                      "--orbit-duration": o.duration,
                      transform: `rotate(${o.from}) translateX(${o.radius}) rotate(-${o.from})`,
                    } as CSSProperties
                  }
                  className="absolute -top-6 -left-6 grid size-12 animate-orbit place-items-center rounded-full border border-line bg-bg text-xl text-primary-text shadow-soft"
                >
                  <Icon name={o.icon} />
                </span>
              ))}
            </div>
          </div>
        </Tile>
        <Tile title={WHY.live.title} desc={WHY.live.desc} onMedia className="min-h-[29rem] md:col-span-3">
          <MediaImage media="live" sizes="(min-width: 768px) 50vw, 100vw" decorative className="object-top" />
          <div className="absolute inset-0 bg-linear-to-t from-device via-scrim via-35% to-transparent" />
          <span className="absolute top-6 left-6 flex items-center gap-2.5 rounded-full bg-scrim px-4 py-2 text-sm font-bold text-on-media">
            <span className="relative size-2.5 rounded-full bg-accent-pink">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent-pink" />
            </span>
            {WHY.live.badge}
          </span>
        </Tile>
        <Tile {...WHY.ads} className="md:col-span-3 lg:col-span-2">
          <DrawnChart />
        </Tile>
        <Tile title={WHY.reports.title} desc={WHY.reports.desc} className="md:col-span-3 lg:col-span-2">
          <GrowingBars rows={WHY.reports.rows} />
        </Tile>
        <Tile {...WHY.global} className="md:col-span-6 lg:col-span-2">
          <Globe />
        </Tile>
      </div>
    </Section>
  );
}
