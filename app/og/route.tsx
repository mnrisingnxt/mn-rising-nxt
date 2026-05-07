import { ImageResponse } from "@vercel/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") ?? "MN Rising NXT";
  const subtitle = searchParams.get("sub") ?? "Start before they tell you to.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          backgroundColor: "#1F1F1F",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Orange accent rule */}
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 80,
            width: 64,
            height: 4,
            backgroundColor: "#E8602C",
            borderRadius: 2,
          }}
        />

        {/* Corner label */}
        <div
          style={{
            position: "absolute",
            top: 80,
            right: 80,
            fontSize: 12,
            color: "#6B6B6B",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          MPLS / ST. PAUL · v.2026
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: title.length > 30 ? 56 : 72,
            fontWeight: 800,
            color: "#F5F1EA",
            lineHeight: 1,
            letterSpacing: "-0.04em",
            marginBottom: 24,
            maxWidth: 900,
          }}
        >
          {title}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 24,
            color: "#6B6B6B",
            marginBottom: 40,
          }}
        >
          {subtitle}
        </div>

        {/* Logo */}
        <div
          style={{
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: "0.05em",
            color: "#E8602C",
            textTransform: "uppercase",
          }}
        >
          MN RISING NXT
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
