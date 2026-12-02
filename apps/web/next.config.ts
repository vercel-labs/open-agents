import type { NextConfig } from "next";
import { LINKS } from "./app/links";

// open-agents.dev is now a single page about eve. Every route the Open Agents
// app served redirects somewhere useful so existing links keep resolving.
const appRoutes = [
  "/sessions",
  "/sessions/:path*",
  "/codespace/:path*",
  "/settings",
  "/settings/:path*",
  "/shared/:path*",
  "/u/:path*",
  "/api/:path*",
  "/opengraph-image",
  "/twitter-image",
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Pages with a direct eve equivalent.
      {
        source: "/deploy-your-own",
        destination: LINKS.codingAgent,
        permanent: true,
      },
      {
        source: "/get-started",
        destination: LINKS.eveGettingStarted,
        permanent: true,
      },
      // App routes (sessions, chats, codespaces, settings, shared links,
      // profiles, API) go to the home page.
      ...appRoutes.map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
      // Anything else, including /:username and /:username/:repo profile
      // pages, also goes home. Static assets and metadata files are excluded.
      {
        source:
          "/:path((?!_next/|favicon\\.ico$|favicon-preview\\.svg$|robots\\.txt$|sitemap\\.xml$|llms\\.txt$).+)",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
