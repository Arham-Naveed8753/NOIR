import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { cx } from "@/lib/cx";
import { ArrowRight } from "./icons";

interface BaseProps {
  variant?: "primary" | "ghost" | "light";
  size?: "large" | "standard" | "small";
  /** Arrow chip. On by default for primary and light. */
  arrow?: boolean;
  className?: string;
  children?: ReactNode;
}

type LinkButtonProps = BaseProps &
  Omit<ComponentProps<typeof Link>, keyof BaseProps | "href"> & { href: string };
type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { href?: undefined };

export function Button({
  variant = "ghost",
  size = variant === "primary" ? "large" : "standard",
  arrow = variant !== "ghost",
  className,
  children,
  ...rest
}: LinkButtonProps | NativeButtonProps) {
  const classes = cx("nr-btn", `nr-btn-${variant}`, `nr-btn-${size}`, className);
  const content = (
    <>
      <span className="nr-btn-label">{children}</span>
      {arrow && (
        // Two arrows: on hover the first slides out and the second slides in behind it
        <span className="nr-btn-chip">
          <span className="nr-btn-arr">
            <ArrowRight />
            <ArrowRight />
          </span>
        </span>
      )}
    </>
  );
  if (rest.href !== undefined) {
    return (
      <Link {...rest} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" {...rest} className={classes}>
      {content}
    </button>
  );
}
