import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { ArrowRight } from "./icons";

interface WidthRowProps {
  title: string;
  /** The lit, wide, full-colour state. Light exactly one row in a list. */
  lit?: boolean;
  /** Small index shown before the title, e.g. "01". */
  num?: string;
  className?: string;
  children?: ReactNode;
}

export function WidthRow({ title, lit, num, className, children }: WidthRowProps) {
  return (
    <div className={cx("nr-row", className)} data-lit={lit ? "" : undefined}>
      {num && (
        <span className="nr-row-num" aria-hidden="true">
          {num}
        </span>
      )}
      <h3 className="nr-row-title">{title}</h3>
      <p className="nr-row-text">{children}</p>
      <span className="nr-row-go" aria-hidden="true">
        <ArrowRight />
      </span>
    </div>
  );
}
