import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

export const alt = "GA — Garri Avetisyan, Senior Product Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const mark = await readFile(path.join(process.cwd(), "public/branding/garri-mark-dark.webp"));
  const markPng = await sharp(mark).png().toBuffer();
  const markUrl = `data:image/png;base64,${markPng.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        background: "linear-gradient(135deg, #171225 0%, #2b1c3c 58%, #4b2448 100%)",
        color: "#fff3ec",
        fontFamily: "sans-serif",
      }}
    >
      {/* The supplied brand asset keeps the letterforms and palm exactly as designed. */}
      <img src={markUrl} width={528} height={235} alt="GA" />
      <div style={{ display: "flex", marginTop: 28, fontSize: 42, fontWeight: 800, letterSpacing: 4 }}>
        GARRI AVETISYAN
      </div>
      <div style={{ display: "flex", marginTop: 14, color: "#ffa4cf", fontSize: 22, fontWeight: 700, letterSpacing: 5 }}>
        SENIOR PRODUCT DESIGNER
      </div>
    </div>,
    size,
  );
}
