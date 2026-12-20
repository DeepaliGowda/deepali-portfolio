import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#765B91",
          color: "#FAF7F4",
          fontSize: 124,
          fontFamily: "Georgia, serif",
          borderRadius: 0,
        }}
      >
        d
      </div>
    ),
    size,
  );
}
