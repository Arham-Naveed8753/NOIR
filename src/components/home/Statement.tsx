"use client";

import { useRef } from "react";
import { statement } from "@/content/home";
import { cx } from "@/lib/cx";
import { GLIDE, gsap, LIVE, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** One line glides past; each word lights as it crosses the reading point. */
export function Statement() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = section.current;
      const strip = el?.querySelector<HTMLElement>(".n-strip");
      if (!el || !strip) return;
      const words = gsap.utils.toArray<HTMLElement>(".n-w");

      gsap.matchMedia().add(LIVE, () => {
        const line = { travel: 0, width: 0 };
        // The scene lasts as long as the line is wide, so it reads at the same pace on every screen
        const measure = () => {
          line.width = document.documentElement.clientWidth;
          line.travel = Math.max(1, strip.scrollWidth - line.width);
          const pace = line.width < 768 ? 1.1 : 0.9;
          const height = Math.round(window.innerHeight + line.travel * pace);
          el.style.setProperty("--read", `${height}px`);
        };
        measure();
        ScrollTrigger.addEventListener("refreshInit", measure);

        const glide = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          onUpdate: () => {
            const readingPoint = line.width * (line.width < 768 ? 0.72 : 0.58);
            const x = glide.progress() * line.travel;
            words.forEach((word) =>
              word.classList.toggle("is-lit", word.offsetLeft - x < readingPoint),
            );
          },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: GLIDE,
            invalidateOnRefresh: true,
            onRefresh: () => glide.vars.onUpdate?.(),
          },
        });
        glide
          .fromTo(strip, { x: 0 }, { x: () => -line.travel })
          .fromTo(".n-readbar span", { scaleX: 0 }, { scaleX: 1 }, 0);

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", measure);
          el.style.removeProperty("--read");
          words.forEach((word) => word.classList.add("is-lit"));
        };
      });
    },
    { scope: section },
  );

  return (
    <section className="n-read" ref={section} data-nav-tone="dark" aria-label="What we believe">
      <div className="n-readstage">
        <p className="n-readlabel">Our approach</p>
        <p className="n-strip nr-display">
          {statement.map(({ text, look }, i) => (
            <span
              key={i}
              className={cx(
                "n-w is-lit",
                look === "slats" && "n-dark",
                look === "lamp" && "n-lamp",
              )}
            >
              {text}{" "}
            </span>
          ))}
        </p>
        <div className="n-readbar" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
