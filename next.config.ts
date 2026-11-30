import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // You have a stray package-lock.json / node_modules in your home folder.
  // Without this, Turbopack (and your editor's TypeScript server) can infer
  // /home/obed as the project root and resolve React from the wrong place.
  turbopack: {
    root: __dirname,
  },

  async rewrites() {
    const apiBase =
      process.env.API_BASE_URL ??
      (process.env.NODE_ENV === "production" ? "" : "http://localhost:3003");
    if (!apiBase) {
      throw new Error("API_BASE_URL must be set in production");
    }

    return {
      beforeFiles: [
        {
          source: "/api/:path*",
          destination: `${apiBase.replace(/\/$/, "")}/api/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
