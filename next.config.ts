import type { NextConfig } from "next";

// Statischer Export für GitHub Pages. Die Seite liegt dort unter /<repo-name>,
// deshalb kommt der Pfad aus NEXT_PUBLIC_BASE_PATH (lokal leer).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
