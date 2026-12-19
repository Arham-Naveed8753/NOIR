import type { Metadata } from "next";
import { PageHead } from "@/components/layout/PageHead";

export const metadata: Metadata = { title: "Case studies" };

export default function CaseStudiesPage() {
  return (
    <PageHead eyebrow="Case studies" title="All work">
      Twelve projects under one roof. Pick a kind of work and we&apos;ll switch the rest off.
    </PageHead>
  );
}
