import type { Metadata } from "next";
import { site } from "@/content/site";

/** Set once the site has its real address. Before that it is a draft, and search engines should skip it. */
export const isLaunched = Boolean(process.env.SITE_URL);

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

interface PageInfo {
  /** Leave out for the home page. */
  title?: string;
  description: string;
  path: string;
  /** The sharing image, if not the studio's own. */
  image?: { url: string; alt: string };
}

/** Title, description, canonical address and sharing preview for a page. */
export function pageMetadata({ title, description, path, image }: PageInfo): Metadata {
  return {
    title: title ?? { absolute: site.title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      title: title ? `${title} | ${site.name}` : site.title,
      description,
      url: path,
      images: [
        image ?? {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: "The word NOIR as solid letters cut into slats, lit in neon pink through a blind",
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
