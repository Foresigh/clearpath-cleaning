import { ImageResponse } from "next/og";
import { site } from "@/config/site";

/**
 * The OpenGraph card, generated at build time. No static asset to keep in sync
 * with the brand — change the tokens in globals.css and update the two colors
 * below to match. Replace this file with a real photograph-based card if the
 * photography ever justifies it.
 */

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GROUND = "#edf0f3";
const INK = "#12161c";
const COBALT = "#2348c9";
const GREY = "#4a5361";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: GROUND,
          padding: 80,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="52" height="52" viewBox="0 0 34 34" fill="none" strokeWidth="2">
            <path d="M3 31V3h28v28H17" stroke={INK} />
            <path d="M17 31a14 14 0 0 1 14-14" stroke={COBALT} strokeDasharray="3 3" />
            <path d="M17 31V17h14" stroke={COBALT} />
          </svg>
          <span style={{ fontSize: 34, color: INK, letterSpacing: "0.04em", fontWeight: 700 }}>
            CLEAR PATH
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 88,
              lineHeight: 1.05,
              color: INK,
              letterSpacing: "-0.03em",
              fontWeight: 700,
              maxWidth: 900,
            }}
          >
            Your Space. Our Responsibility.
          </span>
          <div style={{ display: "flex", width: 120, height: 2, background: COBALT, marginTop: 44 }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <span
            style={{
              fontSize: 26,
              color: GREY,
              fontFamily: "monospace",
              letterSpacing: "0.02em",
            }}
          >
            Commercial &amp; residential cleaning · {site.metro}, {site.region}
          </span>
          <span style={{ fontSize: 26, color: GREY, fontFamily: "system-ui, sans-serif" }}>
            {site.domain}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
