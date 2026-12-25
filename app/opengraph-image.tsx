import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#FFF8F0",
          color: "#24191E",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 64,
          fontFamily: "sans-serif",
          border: "16px solid #E63950",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#1B5E43",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          DECEMBER 25
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 102,
            fontWeight: 800,
            color: "#E63950",
            lineHeight: 1.02,
          }}
        >
          Merry Christmas ✨
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 34,
            fontWeight: 600,
            color: "#24191E",
          }}
        >
          Tap to unwrap your holiday surprise
        </div>
      </div>
    ),
    { ...size }
  );
}
