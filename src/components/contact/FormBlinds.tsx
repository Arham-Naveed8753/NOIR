import type { Variants } from "motion/react";
import * as m from "motion/react-m";
import { EASE_OUT } from "@/lib/motion";

export type BlindsState = "away" | "closing" | "opening";

const SLATS = 12;
const atOnce = { duration: 0 };

// Slats drop shut from their top edge and lift away from their bottom edge, one after another
const slat: Variants = {
  away: { scaleY: 0, originY: 0, transition: atOnce },
  closing: (i: number) => ({
    scaleY: 1,
    originY: 0,
    transition: { duration: 0.55, ease: [0.7, 0, 0.84, 0], delay: i * 0.025, originY: atOnce },
  }),
  opening: (i: number) => ({
    scaleY: 0,
    originY: 1,
    transition: { duration: 0.9, ease: EASE_OUT, delay: i * 0.035, originY: atOnce },
  }),
};

/** Blinds that close over the letter when it is sent, then open on the thank-you. */
export function FormBlinds({ state, onClosed }: { state: BlindsState; onClosed: () => void }) {
  return (
    <div className="ct-blind" aria-hidden="true">
      {Array.from({ length: SLATS }, (_, i) => (
        <m.i
          key={i}
          custom={i}
          variants={slat}
          initial="away"
          animate={state}
          onAnimationComplete={(done) => {
            if (done === "closing" && i === SLATS - 1) onClosed();
          }}
        />
      ))}
    </div>
  );
}
