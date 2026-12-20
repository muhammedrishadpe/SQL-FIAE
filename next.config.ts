import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // sql.js läuft im Backend (API-Route) als reines WebAssembly – kein Bundling nötig
  serverExternalPackages: ["sql.js"],
};

export default nextConfig;
