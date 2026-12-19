import type { Metadata } from "next";
import { PageHead } from "@/components/layout/PageHead";

export const metadata: Metadata = { title: "About us" };

export default function AboutPage() {
  return (
    <PageHead eyebrow="About us" title="A studio that works in the dark." highlight="DARK.">
      NOIR® is a creative studio of designers, directors and developers. We start every project with
      the lights off, then switch on only what matters.
    </PageHead>
  );
}
