import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      { source: "/kandas", destination: "/ml/kandas", permanent: false },
      { source: "/kandas/:slug", destination: "/ml/kandas/:slug", permanent: false },
      { source: "/personalities", destination: "/ml/personalities", permanent: false },
      { source: "/personalities/:slug", destination: "/ml/personalities/:slug", permanent: false },
      { source: "/stories", destination: "/ml/stories", permanent: false },
      { source: "/stories/:slug", destination: "/ml/stories/:slug", permanent: false },
      { source: "/episodes", destination: "/ml/episodes", permanent: false },
      { source: "/episodes/:slug", destination: "/ml/episodes/:slug", permanent: false },
      { source: "/articles", destination: "/ml/articles", permanent: false },
      { source: "/articles/:slug", destination: "/ml/articles/:slug", permanent: false },
      { source: "/lessons", destination: "/ml/lessons", permanent: false },
      { source: "/about", destination: "/ml/about", permanent: false },
      { source: "/privacy-policy", destination: "/ml/privacy-policy", permanent: false },
      { source: "/terms", destination: "/ml/terms", permanent: false },
    ];
  },
};

export default nextConfig;
