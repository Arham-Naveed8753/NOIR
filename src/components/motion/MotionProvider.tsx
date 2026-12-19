"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Loads only the Framer Motion features the site uses. Inside it, use `m` from "motion/react-m", not `motion`.
 * Layout animations need `domMax`: wrap just the part that uses them in its own LazyMotion.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
