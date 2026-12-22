"use client";

import { useRef } from "react";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

/** A quote whose words light from dark grey to white as they pass 62% of the screen's height. */
export function QuoteWords({ text }: { text: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        root.current
          ?.querySelectorAll(".pj-qw")
          .forEach((word) =>
            ScrollTrigger.create({ trigger: word, start: "top 62%", toggleClass: "is-lit" }),
          );
      });
    },
    { scope: root },
  );

  const words = text.split(" ");
  return (
    <p ref={root}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="pj-qw">{word}</span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </p>
  );
}
