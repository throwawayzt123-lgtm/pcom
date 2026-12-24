import { ImageResponse } from "next/og";
import { LOGO_C, LOGO_P } from "@/components/ui/logo";
import { HERO, SITE } from "@/config/site";

export const alt = `${SITE.name}: ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image generation cannot read CSS variables, so these mirror the tokens in globals.css. */
const COLORS = { bg: "#05080b", ink: "#f4f8fa", muted: "#93a1ac", primary: "#15b2e4" };

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        background: COLORS.bg,
        color: COLORS.ink,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 40, fontWeight: 700 }}>
        <svg width="64" height="80" viewBox="0 0 131 164">
          <path d={LOGO_P} fill={COLORS.ink} />
          <path d={LOGO_C} fill={COLORS.primary} />
        </svg>
        {SITE.name}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: -3,
        }}
      >
        <span>{HERO.lines[0]}</span>
        <span>{HERO.lines[1]}</span>
        <span style={{ color: COLORS.primary }}>{`${HERO.lines[2]} ${HERO.highlight}`}</span>
      </div>
      <div style={{ display: "flex", fontSize: 30, color: COLORS.muted }}>{HERO.eyebrow}</div>
    </div>,
    size,
  );
}
