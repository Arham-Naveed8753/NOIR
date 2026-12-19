import type { Metadata } from "next";
import { PageHead } from "@/components/layout/PageHead";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <PageHead eyebrow="Services" title="What we light." highlight="LIGHT.">
      Six things we do well. Most projects mix two or three; every one starts with the same
      question: what should people see first?
    </PageHead>
  );
}
