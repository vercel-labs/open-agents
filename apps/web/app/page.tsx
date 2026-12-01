import { LandingPage } from "@/components/landing/hero";
import { LINKS } from "./links";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Open Agents is now eve",
  description:
    "Open Agents is now eve. Build cloud coding agents with eve, Vercel's open-source agent framework.",
  about: {
    "@type": "SoftwareSourceCode",
    name: "eve",
    codeRepository: LINKS.eveGitHub,
    programmingLanguage: "TypeScript",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage />
    </>
  );
}
