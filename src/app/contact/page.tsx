import type { Metadata } from "next";
import { PageHead } from "@/components/layout/PageHead";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  return (
    <PageHead eyebrow="Contact us" title="Let's turn something on." highlight="ON.">
      Five quick questions. The more we know, the sharper our first reply.
    </PageHead>
  );
}
