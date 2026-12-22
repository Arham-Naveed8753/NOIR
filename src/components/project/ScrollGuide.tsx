"use client";

import { useRef } from "react";
import { cx } from "@/lib/cx";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

export const sections = [
  { id: "pj-over", label: "Overview" },
  { id: "pj-proc", label: "Process" },
  { id: "pj-sw", label: "Lights" },
  { id: "pj-pal", label: "Palette" },
  { id: "pj-gal", label: "Details" },
  { id: "pj-res", label: "Results" },
] as const;

/** The reading progress line along the top, and the section dots on the right (wide screens). */
export function ScrollGuide() {
  const bar = useRef<HTMLSpanElement>(null);
  const index = useRef<HTMLElement>(null);

  useGSAP(() => {
    const nav = index.current;
    const links = nav ? Array.from(nav.querySelectorAll("a")) : [];
    const targets = sections.map(({ id }) => document.getElementById(id));
    const nextBand = document.querySelector(".pj-next");

    const update = (progress: number) => {
      const vh = window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      // The current section is the last one whose top has passed 45% of the screen
      let current = -1;
      targets.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < vh * 0.45) current = i;
      });
      links.forEach((a, i) => {
        a.classList.toggle("is-on", i === current);
        if (i === current) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      // Hidden over the hero and the Next band
      const shown =
        window.scrollY > vh * 0.6 && (nextBand?.getBoundingClientRect().top ?? vh) > vh * 0.5;
      nav?.classList.toggle("is-shown", shown);
    };

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => update(self.progress),
      onRefresh: (self) => update(self.progress),
    });
    update(trigger.progress);
  });

  const jump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: window.scrollY + target.getBoundingClientRect().top - 80,
      behavior: reduced ? "auto" : "smooth",
    });
    // Keyboard and screen reader users carry on from there
    target.focus({ preventScroll: true });
  };

  return (
    <>
      <div className="pj-progress" aria-hidden="true">
        <span ref={bar} />
      </div>
      <nav className={cx("pj-index")} ref={index} aria-label="Sections of this project">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} onClick={(e) => jump(e, id)}>
            <i />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
