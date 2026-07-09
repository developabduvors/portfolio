import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Abduvoris Gayratov — Full-Stack Developer";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a1214",
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(86,194,176,0.16), transparent 70%)",
          color: "#ede7d8",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#56c2b0" }}>
          {"<abduvoris_dev/>"}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: "-2px",
          }}
        >
          Abduvoris Gayratov
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 40,
            color: "#56c2b0",
          }}
        >
          Full-Stack Developer
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 44,
            fontSize: 26,
            color: "#92a5a1",
          }}
        >
          React · Next.js · TypeScript · Supabase
        </div>
      </div>
    ),
    size,
  );
}
