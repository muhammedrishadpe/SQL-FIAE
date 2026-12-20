import type { NextConfig } from "next";

// auf GitHub Pages liegt die Seite unter /SQL-FIAE, lokal unter /
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
