import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Abdelrahman Mamdouh — Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0a0a0a",
          color: "#ededed",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            fontWeight: 600,
          }}
        >
          <span>AM</span>
          <span style={{ color: "#22d3ee" }}>.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Abdelrahman Mamdouh
          </div>
          <div
            style={{
              fontSize: "36px",
              fontWeight: 600,
              color: "#22d3ee",
            }}
          >
            Full-Stack Developer
          </div>
        </div>

        <div
          style={{
            fontSize: "22px",
            color: "#a1a1a1",
          }}
        >
          Next.js · NestJS · React · TypeScript · PostgreSQL · MongoDB
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
