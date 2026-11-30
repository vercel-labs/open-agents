import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_URL } from "./links";
import "./globals.css";

const title = "Open Agents is now eve";
const description =
  "Open Agents has been retired. Build cloud coding agents with eve, Vercel's open-source framework for durable, long-running agents. Start with the eve Coding Agent template.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Open Agents",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
