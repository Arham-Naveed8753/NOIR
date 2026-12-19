import Link from "next/link";
import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";

interface WordmarkProps {
  /** Link target; omit for plain text. */
  href?: string;
  /** Font size, px or CSS length. */
  size?: number | string;
  /** Cut the letters with slats. Use at 80px and up. */
  cut?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function Wordmark({ href, size, cut, className, style }: WordmarkProps) {
  const props = {
    className: cx("nr-mark", cut && "nr-mark-cut", className),
    style: { fontSize: size, ...style },
  };
  const name = (
    <>
      <span>NOIR</span>
      <sup>®</sup>
    </>
  );
  return href ? (
    <Link href={href} aria-label="NOIR home" {...props}>
      {name}
    </Link>
  ) : (
    <span {...props}>{name}</span>
  );
}
