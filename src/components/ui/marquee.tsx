import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = { children: ReactNode; seconds?: number; reverse?: boolean; className?: string };

/** Magic UI marquee pattern. Pauses on hover and focus; copies are hidden from assistive tech. */
export function Marquee({ children, seconds = 40, reverse, className }: Props) {
  return (
    <div className={cn("fade-x group/mq overflow-hidden", className)}>
      <div
        style={{ "--marquee-duration": `${seconds}s` } as CSSProperties}
        className={cn(
          "flex w-max animate-marquee group-focus-within/mq:[animation-play-state:paused] group-hover/mq:[animation-play-state:paused] group-data-paused/pause:[animation-play-state:paused]",
          reverse && "[animation-direction:reverse]",
        )}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
