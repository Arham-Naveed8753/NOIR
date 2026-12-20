import { ComeIn } from "@/components/home/ComeIn";
import { Doorway } from "@/components/home/Doorway";
import { FooterEntrance } from "@/components/home/FooterEntrance";
import { Hero } from "@/components/home/Hero";
import { NavTone } from "@/components/home/NavTone";
import { Reel } from "@/components/home/Reel";
import { Statement } from "@/components/home/Statement";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { Work } from "@/components/home/Work";
import { site, socials } from "@/content/site";
import { pageMetadata, siteUrl } from "@/lib/seo";
import "@/styles/home.css";

export const metadata = pageMetadata({ description: site.description, path: "/" });

/** Tells search engines who the site belongs to. */
const studio = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  url: siteUrl,
  logo: `${siteUrl}/apple-icon.png`,
  // Placeholder links are left out
  sameAs: socials.map(({ href }) => href).filter((href) => href.startsWith("https://")),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(studio).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Statement />
      <Reel />
      <Work />
      <WhatWeDo />
      <Doorway />
      <ComeIn />
      <FooterEntrance />
      <NavTone />
    </>
  );
}
