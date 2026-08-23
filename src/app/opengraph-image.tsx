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

const GROUND = "#f7f5f1";
const INK = "#14181c";
const BRASS = "#b08d57";
const WARM_GREY = "#6b635a";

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
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="44" height="30" viewBox="0 0 24 16" fill="none">
            <path d="M1 15h6.5V8.5H15V2h8" stroke={BRASS} strokeWidth="1.6" strokeLinecap="square" />
          </svg>
          <span style={{ fontSize: 38, color: INK, letterSpacing: "-0.02em" }}>ClearPath</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 88,
              lineHeight: 1.05,
              color: INK,
              letterSpacing: "-0.03em",
              maxWidth: 900,
            }}
          >
            A standard you stop having to check.
          </span>
          <div style={{ display: "flex", width: 120, height: 2, background: BRASS, marginTop: 44 }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <span
            style={{
              fontSize: 26,
              color: WARM_GREY,
              fontFamily: "system-ui, sans-serif",
              letterSpacing: "0.02em",
            }}
          >
            Commercial &amp; residential cleaning · {site.address.city}, {site.address.region}
          </span>
          <span style={{ fontSize: 26, color: WARM_GREY, fontFamily: "system-ui, sans-serif" }}>
            {site.domain}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
