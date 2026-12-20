import type { ReactNode } from "react";
import { RevealWords } from "@/components/motion/RevealWords";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cx } from "@/lib/cx";

interface PageHeadProps {
  eyebrow: string;
  /** Written in sentence case for screen readers; shown in capitals. */
  title: string;
  /** The title word to show in neon, in capitals. */
  highlight?: string;
  /** The lede. */
  children: ReactNode;
  /** Anything below the lede, such as jump links. */
  after?: ReactNode;
  className?: string;
}

export function PageHead({ eyebrow, title, highlight, children, after, className }: PageHeadProps) {
  return (
    <section className={cx("pg-head", className)} aria-label={eyebrow}>
      <div className="n-wrap pg-headin">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="pg-h1" aria-label={title}>
          <RevealWords words={title.toUpperCase()} highlight={highlight} />
        </h1>
        <p className="pg-lede">{children}</p>
        {after}
      </div>
    </section>
  );
}
