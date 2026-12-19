"use client";

import * as m from "motion/react-m";
import { Fragment } from "react";
import { EASE_OUT } from "@/lib/motion";

/** Heading words that rise out of a mask one after another. Give the heading itself an aria-label. */
export function RevealWords({ words, highlight }: { words: string; highlight?: string }) {
  return words.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="n-rv">
        <m.span
          className={word === highlight ? "pg-hl" : undefined}
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.95, delay: i * 0.07, ease: EASE_OUT }}
        >
          {word}
        </m.span>
      </span>
    </Fragment>
  ));
}
