"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/lib/motion";

const tags = { div: m.div, nav: m.nav };

interface RevealProps {
  as?: keyof typeof tags;
  className?: string;
  "aria-label"?: string;
  /** Place among neighbours that arrive together; each waits a little longer. */
  order?: number;
  /** How much must be on screen before it rises. */
  amount?: number;
  children: ReactNode;
}

/** A section that rises in the first time it comes on screen. */
export function Reveal({ as = "div", order = 0, amount = 0.15, children, ...rest }: RevealProps) {
  const Tag = tags[as];
  const delay = order * 0.12;
  return (
    <Tag
      {...rest}
      data-reveal=""
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -6% 0px" }}
      transition={{
        opacity: { duration: 0.9, ease: EASE_OUT, delay },
        y: { duration: 1.1, ease: EASE_OUT, delay },
      }}
    >
      {children}
    </Tag>
  );
}
