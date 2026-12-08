import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

export const alt = "GA — Garri Avetisyan, Senior Product Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/branding/garri-logo-dark.webp"));
  // The full logo contains a larger master of the GA mark above the wordmark.
  const markPng = await sharp(logo).extract({ left: 0, top: 0, width: 950, height: 420 }).png().toBuffer();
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
      <img src={markUrl} width={650} height={287} alt="GA" />
      <div style={{ display: "flex", marginTop: 16, fontSize: 46, fontWeight: 900, letterSpacing: 3 }}>
        GARRI AVETISYAN
      </div>
      <div style={{ display: "flex", marginTop: 12, color: "#ffa4cf", fontSize: 25, fontWeight: 800, letterSpacing: 4 }}>
        SENIOR PRODUCT DESIGNER
      </div>
    </div>,
    size,
  );
}
