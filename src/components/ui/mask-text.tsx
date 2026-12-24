"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useReveal } from "./reveal";

/** Each line slides up from behind a mask. Screen readers get one plain sentence. */
export function MaskText({ lines, className }: { lines: readonly string[]; className?: string }) {
  const ref = useReveal<HTMLSpanElement>();
  return (
    <span ref={ref} data-mask="" className={cn("block", className)}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, i) => (
        <span key={line} aria-hidden="true" className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
          <span data-line="" className="block" style={{ "--i": i } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
