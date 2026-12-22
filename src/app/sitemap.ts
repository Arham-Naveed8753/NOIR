import type { MetadataRoute } from "next";
import { projectHref, projects } from "@/content/projects";
import { pages } from "@/content/site";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...pages.map(({ href }) => ({ url: siteUrl + href })),
    ...projects.map(({ slug }) => ({ url: siteUrl + projectHref(slug) })),
  ];
}
