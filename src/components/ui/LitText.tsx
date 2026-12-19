import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";

interface LitTextProps {
  /** 0 dark, 1 fully read. */
  lit?: number;
  as?: "p" | "h2";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** A statement that a band of neon reads line by line. */
export function LitText({ lit = 1, as: Tag = "p", className, style, children }: LitTextProps) {
  const vars = { margin: 0, "--lit": Math.max(0, Math.min(1, lit)) } as CSSProperties;
  return (
    <Tag className={cx("nr-lit", "statement", className)} style={{ ...vars, ...style }}>
      {children}
    </Tag>
  );
}
