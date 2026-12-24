import { useId } from "react";

/** Vector redraw of public/brand/logo-mark.png on a 131 × 164 grid. */
export const LOGO_P =
  "M15.8 1H80C108.5 1 130 20 130 47C130 75 108.5 93.4 80 93.4H36.6C42 82 52 75.3 63 75.3H84C100 75.3 110.5 64 110.5 47C110.5 30.5 100 19 84 19H35.6V51.7C28 53 21.5 55.5 15.8 59.2Z";
export const LOGO_C =
  "M35.5 61V76.7C25 83 18.9 94 18.9 106.5C18.9 128.5 36.5 145.5 58.5 145.5C76.5 145.5 91 136 98.6 119.5L112.2 132C101 152 82 163.5 58.5 163.5C26 163.5 .5 138.5 .5 106.5C.5 84.5 14 67.5 35.5 61Z";

export function LogoMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 131 164" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--logo-from)" />
          <stop offset="1" stopColor="var(--logo-to)" />
        </linearGradient>
      </defs>
      <path d={LOGO_P} fill="currentColor" />
      <path d={LOGO_C} fill={`url(#${id})`} />
    </svg>
  );
}
