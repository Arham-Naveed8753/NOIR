import type { Variants } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

const SLATS = 10;

/** A clip shape of ten slats; each one covers from its top edge down to `open` (0 to 1) of its height. */
function slats(open: number) {
  const points = Array.from({ length: SLATS }, (_, i) => {
    const top = (i / SLATS) * 100;
    const bottom = ((i + open) / SLATS) * 100;
    return `0% ${top}%, 100% ${top}%, 100% ${bottom}%, 0% ${bottom}%`;
  });
  return `polygon(${points.join(", ")})`;
}

/** Seconds the first blinds take to close before the projects that stay start to move. */
export const CLOSING = 0.46;

/** The picture. `custom` is its delay in seconds. */
export const picture: Variants = {
  shut: { clipPath: slats(0) },
  open: (delay: number) => ({
    clipPath: slats(1),
    transition: { duration: 0.9, ease: EASE_OUT, delay },
  }),
  closing: (delay: number) => ({
    clipPath: slats(0),
    transition: { duration: 0.44, ease: [0.7, 0, 0.84, 0], delay },
  }),
};

/** The caption under it. */
export const caption: Variants = {
  shut: { opacity: 0, y: 14 },
  open: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT, delay: delay + 0.12 },
  }),
  closing: (delay: number) => ({
    opacity: 0,
    y: 8,
    transition: { duration: 0.3, ease: "easeIn", delay },
  }),
};
