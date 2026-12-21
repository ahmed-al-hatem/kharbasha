import { ImageResponse } from "next/og";
import tokens from "@kharbasha/tokens/tokens.json";
const { light, scale } = tokens;
export const alt = "Kharbasha · Hand-drawn React components";
export const size = { width: 1200, height: 630 };
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          width: "100%",
          background: light.paper,
          color: light.ink,
          flexDirection: "column",
          fontSize: scale["text-2xl"],
        }}
      >
        <div
          style={{
            display: "flex",
            background: light.primary,
            fontSize: parseInt(scale["text-2xl"]) * 3,
            padding: scale["space-6"],
            transform: "rotate(-1deg)",
          }}
        >
          Kharbasha
        </div>
        <div style={{ marginTop: scale["space-6"] }}>
          Hand-drawn React components · RTL + LTR
        </div>
      </div>
    ),
    size,
  );
}
