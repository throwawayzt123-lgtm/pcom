"use client";

import type { Ref } from "react";
import { LOGO_C, LOGO_P } from "./logo";

/** The solid middle bar of the P. Zooming here means the hole ends up covering the screen. */
const FOCUS = { x: 65, y: 84.3 };
const UNIT = 0.17;
const ZOOM = 70;

const base = (scale: number) => `scale(${scale * UNIT}) translate(${-FOCUS.x} ${-FOCUS.y})`;

/** progress 0 → logo-sized hole, 1 → the whole screen is the hole. Exponential, so speed feels even. */
export function setCutout(group: SVGGElement | null, progress: number) {
  group?.setAttribute("transform", base(Math.pow(ZOOM, progress)));
}

/**
 * A full-screen sheet with the logo cut out of it. Vector instead of a PNG
 * mask-image, because the source PNG is 131px wide and blurs when it is scaled up.
 */
export function LogoCutout({ ref, className }: { ref: Ref<SVGGElement>; className?: string }) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <g ref={ref} transform={base(1)}>
        <path fillRule="evenodd" d={`M-4000 -4000H4000V4000H-4000Z${LOGO_P}${LOGO_C}`} />
      </g>
    </svg>
  );
}
