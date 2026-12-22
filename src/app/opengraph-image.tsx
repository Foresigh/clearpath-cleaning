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

const NAVY = "#0b1f33";
const WHITE = "#ffffff";
const TEAL = "#5fdccb";
const MUTED = "#c9d6e2";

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
          background: NAVY,
          padding: 80,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="66" height="64" viewBox="0 0 66 64">
            <path d="M40.33 17.46A19.5 19.5 0 1 0 45.37 46" fill="none" stroke={WHITE} strokeWidth="9" strokeLinecap="round" />
            <path
              d="M18 53C24 43 34 36.5 46 27.4 49.9 24.4 52.3 20.6 53.5 16.6L55.3 17.3C54.7 21.6 52.3 26.4 48.9 30.4 41.5 39 35.6 45.4 32.6 53Z"
              fill={TEAL}
            />
            <path d="M56.5 2.5c.85 5.2 2.8 7.15 8 8-5.2.85-7.15 2.8-8 8-.85-5.2-2.8-7.15-8-8 5.2-.85 7.15-2.8 8-8z" fill={TEAL} />
          </svg>
          <span style={{ display: "flex", fontSize: 40, color: WHITE, letterSpacing: "-0.02em", fontWeight: 700 }}>
            Clear<span style={{ color: TEAL, marginLeft: 10 }}>Path</span>
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 88,
              lineHeight: 1.05,
              color: WHITE,
              letterSpacing: "-0.035em",
              fontWeight: 700,
              maxWidth: 900,
            }}
          >
            Your Space. Our Responsibility.
          </span>
          <div style={{ display: "flex", width: 120, height: 4, borderRadius: 4, background: TEAL, marginTop: 44 }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <span
            style={{
              fontSize: 26,
              color: MUTED,
            }}
          >
            Commercial &amp; residential cleaning · {site.metro}, {site.region}
          </span>
          <span style={{ fontSize: 26, color: MUTED }}>
            {site.domain}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
