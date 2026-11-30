import type { NextConfig } from "next";

// open-agents.dev is now a single static page. Every former route (sessions,
// shared links, profiles, settings, API endpoints) redirects to it so existing
// inbound links keep resolving.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source:
          "/:path((?!_next/|favicon\\.ico$|robots\\.txt$|sitemap\\.xml$|llms\\.txt$).+)",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
