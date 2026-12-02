import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Codex preview opens 127.0.0.1; allow its development scripts and HMR
  // connection so client controls hydrate there as they do on localhost.
  allowedDevOrigins: ["127.0.0.1"],
  // Keep the local preview isolated from production builds. Sharing .next
  // while both are running makes Turbopack serve stale development modules.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};

export default nextConfig;
