import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// Before launch, pages carry a "noindex" tag instead of being blocked here: a crawler has to read it to obey it
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
