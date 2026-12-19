import type { CSSProperties, ReactNode, Ref } from "react";
import { cx } from "@/lib/cx";

interface BlindProps {
  ref?: Ref<HTMLDivElement>;
  /** 0 shut, 1 open. */
  open?: number;
  /** Number of slats. Default 12. */
  slats?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** Content seen through horizontal slats. */
export function Blind({ ref, open = 1, slats, className, style, children }: BlindProps) {
  const o = Math.max(0, Math.min(1, open));
  const vars = { "--open": o, ...(slats && { "--n": slats }) } as CSSProperties;
  const mask = o >= 0.999 ? { WebkitMaskImage: "none", maskImage: "none" } : null;
  return (
    <div ref={ref} className={cx("nr-blind", className)} style={{ ...vars, ...mask, ...style }}>
      {children}
    </div>
  );
}
