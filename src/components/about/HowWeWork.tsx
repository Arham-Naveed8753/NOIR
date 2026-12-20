"use client";

import { useRef, useState } from "react";
import { steps } from "@/content/about";
import { cx } from "@/lib/cx";
import { GLIDE, gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** The step at the reading line lights up, the big number rolls to it and the rail fills. */
export function HowWeWork() {
  const section = useRef<HTMLElement>(null);
  // With motion off, every step stays lit
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>(".ab-step");
        items.forEach((item, i) => {
          if (i === 0) return;
          ScrollTrigger.create({
            trigger: item,
            start: "top 55%",
            onEnter: () => setActive(i),
            onLeaveBack: () => setActive(i - 1),
          });
        });
        gsap.fromTo(
          ".ab-railfill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: items[0],
              start: "top 55%",
              endTrigger: items[items.length - 1],
              end: "top+=40 55%",
              scrub: GLIDE,
            },
          },
        );
        // Runs before the triggers are first measured, so a page opened further down still lands right
        setActive(0);
        return () => setActive(null);
      });
    },
    { scope: section },
  );

  return (
    <section className="ab-how" ref={section} aria-labelledby="ab-pt">
      <div className="n-wrap ab-howin">
        <div className="ab-howside">
          <h2 className="ab-h2" id="ab-pt">
            How we work
          </h2>
          <div className="ab-big" aria-hidden="true">
            <span className="ab-bigroll" style={{ transform: `translateY(${-(active ?? 0)}em)` }}>
              {steps.map((step, i) => (
                <span key={step.title}>{`0${i + 1}`}</span>
              ))}
            </span>
          </div>
          <p className="ab-howcap">Three switches, flipped in order.</p>
        </div>
        <div className="ab-stepswrap">
          <span className="ab-rail" aria-hidden="true">
            <span className="ab-railfill" />
          </span>
          <ol className="ab-steps">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className={cx(
                  "ab-step",
                  (active === null || i === active) && "is-lit",
                  active !== null && i < active && "is-past",
                )}
              >
                <span className="ab-sdot" aria-hidden="true" />
                <span className="ab-snum">{`0${i + 1}`}</span>
                <h3 className="ab-sh">{step.title}</h3>
                <p className="ab-sp">{step.text}</p>
                <ul className="ab-stags">
                  {step.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
