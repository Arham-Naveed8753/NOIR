import type { ReactNode } from "react";
import { RevealWords } from "@/components/motion/RevealWords";

interface PageHeadProps {
  eyebrow: string;
  /** Written in sentence case for screen readers; shown in capitals. */
  title: string;
  /** The title word to show in neon, in capitals. */
  highlight?: string;
  children: ReactNode;
}

export function PageHead({ eyebrow, title, highlight, children }: PageHeadProps) {
  return (
    <section className="pg-head" aria-label={eyebrow}>
      <div className="n-wrap pg-headin">
        <p className="cs-eyebrow">
          <span className="cs-dot" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="pg-h1" aria-label={title}>
          <RevealWords words={title.toUpperCase()} highlight={highlight} />
        </h1>
        <p className="pg-lede">{children}</p>
      </div>
    </section>
  );
}
