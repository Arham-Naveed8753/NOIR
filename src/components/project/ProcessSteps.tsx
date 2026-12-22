"use client";

import { useRef } from "react";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";

interface Step {
  when: string;
  title: string;
  text: string;
}

/** Four stages on a line that fills as the section scrolls by. Each lights when the line reaches it. */
export function ProcessSteps({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const section = el?.closest("section");
      const fill = el?.querySelector<HTMLElement>(".pj-stline span");
      const items = el ? Array.from(el.querySelectorAll<HTMLElement>(".pj-st")) : [];
      if (!section || !fill) return;
      gsap.matchMedia().add(MOTION_OK, () => {
        const light = (progress: number) => {
          fill.style.transform = `scaleX(${progress.toFixed(3)})`;
          items.forEach((item, i) =>
            item.classList.toggle("is-lit", progress >= i / (items.length - 1) - 0.02),
          );
        };
        gsap.timeline({
          scrollTrigger: {
            trigger: section,
            // Fills from when its top is 75% down the screen, over 80% of its height
            start: "top 75%",
            end: () => `+=${section.offsetHeight * 0.8}`,
            onUpdate: (self) => light(self.progress),
            onRefresh: (self) => light(self.progress),
          },
        });
        return () => {
          fill.style.transform = "";
          items.forEach((item) => item.classList.remove("is-lit"));
        };
      });
    },
    { scope: root },
  );

  return (
    <div className="pj-steps" ref={root}>
      <span className="pj-stline" aria-hidden="true">
        <span />
      </span>
      <ol>
        {steps.map((step) => (
          <li key={step.title} className="pj-st">
            <span className="pj-stdot" aria-hidden="true" />
            <span className="pj-stw">{step.when}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
