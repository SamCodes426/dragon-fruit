import { ImageResponse } from "next/og";

import { FARM_NAME, FARM_TAGLINE } from "@/data/farm";

export const alt = `${FARM_NAME} — fresh organic dragon fruit`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Default social card for every page that doesn't define its own.
 * Only inline styles work here — Satori does not run Tailwind.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background:
          "linear-gradient(135deg, #12281C 0%, #1E3D2B 55%, #3F1F33 100%)",
        color: "#FAF6EE",
        fontFamily: "serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 56,
            height: 68,
            borderRadius: "50%",
            background: "#D31F6B",
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 30,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#C3CFAE",
            fontFamily: "sans-serif",
          }}
        >
          {FARM_TAGLINE}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 96, lineHeight: 1.05, maxWidth: 940 }}>
          Naturally grown.
        </div>
        <div style={{ fontSize: 96, lineHeight: 1.05, color: "#F0A3C0" }}>
          Freshly harvested.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderTop: "1px solid rgba(250,246,238,0.18)",
          paddingTop: 28,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34 }}>{FARM_NAME}</div>
        <div style={{ fontSize: 24, color: "#C3CFAE" }}>
          Red · White · Yellow dragon fruit
        </div>
      </div>
    </div>,
    size,
  );
}
