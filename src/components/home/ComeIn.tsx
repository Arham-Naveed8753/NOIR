"use client";

import { type CSSProperties, useRef } from "react";
import { MaskedWords } from "@/components/motion/MaskedWords";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { gsap, LIVE, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { followPointer } from "@/lib/pointer";

const letters = (word: string, from: number) =>
  [...word].map((letter, i) => (
    <span key={i} className="n-rv">
      <span className="n-cl" style={{ "--i": from + i } as CSSProperties}>
        {letter}
      </span>
    </span>
  ));

/**
 * The words walk in as the section arrives, light through blinds drifts across the neon,
 * and the button leans towards the pointer.
 */
export function ComeIn() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = section.current;
      const copy = el?.querySelector<HTMLElement>(".n-cin");
      const magnet = el?.querySelector<HTMLElement>(".n-magnet");
      if (!el || !copy || !magnet) return;

      gsap.matchMedia().add(LIVE, () => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 78%",
          onEnter: () => copy.classList.add("is-on"),
        });
        // Scrolled back above it: ready to walk in again
        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          onLeaveBack: () => copy.classList.remove("is-on"),
        });

        const slats = el.querySelector(".n-cslats");
        gsap.fromTo(
          slats,
          { y: 90 },
          { y: -90, ease: "none", scrollTrigger: { trigger: el, scrub: true } },
        );
        const drift = gsap.quickSetter(slats, "x", "px");
        const stop = followPointer(({ x }) => drift(x * -14));

        const lean = { duration: 0.5, ease: "power3" };
        const toX = gsap.quickTo(magnet, "x", lean);
        const toY = gsap.quickTo(magnet, "y", lean);
        const onMove = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          const box = magnet.getBoundingClientRect();
          // Measured from where the button rests, not from where it has leaned to
          const dx = e.clientX - (box.left + box.width / 2) + Number(gsap.getProperty(magnet, "x"));
          const dy = e.clientY - (box.top + box.height / 2) + Number(gsap.getProperty(magnet, "y"));
          const near = Math.hypot(dx, dy) < Math.max(box.width, 160);
          toX(near ? dx * 0.22 : 0);
          toY(near ? dy * 0.28 : 0);
        };
        window.addEventListener("pointermove", onMove, { passive: true });

        return () => {
          stop();
          window.removeEventListener("pointermove", onMove);
          copy.classList.remove("is-on");
        };
      });
    },
    { scope: section },
  );

  return (
    <section
      className="n-contact"
      id="contact"
      ref={section}
      data-nav-tone="neon"
      data-nav-solid=""
      data-theme="neon"
      aria-label="Contact"
    >
      <div className="n-cslats" aria-hidden="true" />
      <div className="n-wrap n-pad n-cin" data-caption="">
        <h2 className="nr-display n-scene-type n-cometitle" aria-label="Come in">
          {letters("Come", 0)}
          <span className="n-cspace" />
          {letters("in", 4)}
        </h2>
        <div className="n-comerow">
          <p className="n-comelede">
            <MaskedWords
              text="Bring the awkward brief, the half idea, or the thing nobody will sign off. We'll tell you what we'd light first."
              from={3}
              step={0.35}
            />
          </p>
          <div className="n-comeact">
            <div className="n-capfade" style={{ "--i": 10 } as CSSProperties}>
              <span className="n-magnet">
                <Button variant="primary" href="/contact">
                  Start a project
                </Button>
              </span>
            </div>
            <span className="n-capfade n-mail" style={{ "--i": 11 } as CSSProperties}>
              {site.email}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
