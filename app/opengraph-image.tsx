import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = "Deepali M V — React Native & Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Typographic card only — no photographs or invented imagery. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#FAF7F4",
          color: "#24212A",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 44, display: "flex" }}>
          deepali<span style={{ color: "#8F75A8" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 1.05, display: "flex" }}>{portfolio.name}</div>
          <div style={{ fontSize: 44, marginTop: 24, color: "#765B91", fontStyle: "italic", display: "flex" }}>
            {portfolio.hero.title}
          </div>
        </div>
        <div style={{ height: 2, background: "#E6DFE5", display: "flex" }} />
      </div>
    ),
    size,
  );
}
