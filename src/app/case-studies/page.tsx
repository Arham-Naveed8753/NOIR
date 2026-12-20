import type { Metadata } from "next";
import { CaseStudies } from "@/components/case-studies/CaseStudies";
import "@/styles/case-studies.css";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Identity, digital, campaign and film projects by NOIR®.",
};

export default function CaseStudiesPage() {
  return <CaseStudies />;
}
