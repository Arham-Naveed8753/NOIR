import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** One or two words of status. */
export function Badge({ className, children }: { className?: string; children?: ReactNode }) {
  return <span className={cx("nr-badge", className)}>{children}</span>;
}
