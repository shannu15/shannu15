import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: 80,
          background: "#0a0a0a",
          color: "#ededed",
          fontSize: 56,
        }}
      >
        <div style={{ opacity: 0.7, fontSize: 24 }}>{siteConfig.role}</div>
        <div style={{ fontWeight: 600 }}>{siteConfig.name}</div>
        <div style={{ marginTop: 12, fontSize: 28, opacity: 0.8 }}>
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

