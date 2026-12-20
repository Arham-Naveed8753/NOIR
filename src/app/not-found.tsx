import type { Metadata } from "next";
import { PageHead } from "@/components/layout/PageHead";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHead
      className="pg-lost"
      eyebrow="404: page not found"
      title="Nothing lit here."
      highlight="LIT"
      after={
        <div className="pg-lostlinks">
          <Button variant="primary" href="/">
            Back to home
          </Button>
          <Button href="/case-studies">See our work</Button>
        </div>
      }
    >
      This page has moved, or it was never switched on.
    </PageHead>
  );
}
