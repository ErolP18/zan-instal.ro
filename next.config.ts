import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      { source: "/despre", destination: "/", permanent: true },
      // www → domeniul canonic (fără www); acum www servește conținut duplicat cu 200.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.zan-instal.ro" }],
        destination: "https://zan-instal.ro/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
