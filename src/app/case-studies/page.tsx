import { CaseStudies } from "@/components/case-studies/CaseStudies";
import { pageMetadata } from "@/lib/seo";
import "@/styles/case-studies.css";

export const metadata = pageMetadata({
  title: "Case studies",
  description: "Identity, digital, campaign and film projects by NOIR®.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return <CaseStudies />;
}
