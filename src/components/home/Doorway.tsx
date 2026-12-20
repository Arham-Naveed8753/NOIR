"use client";

import { useRef } from "react";
import { ScenePicture } from "@/components/ui/ScenePicture";
import { gsap, LIVE, useGSAP } from "@/lib/gsap";

/** The door. Its words fade, then neon floods the screen and leads into "Come in". */
export function Doorway() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = section.current;
      if (!el) return;
      gsap.matchMedia().add(LIVE, () => {
        gsap
          .timeline({
            defaults: { ease: "none", duration: 0.1 },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              onUpdate: ({ progress }) => {
                el.dataset.navTone = progress > 0.84 ? "neon" : "dark";
              },
            },
          })
          .fromTo(".n-doorcopy", { opacity: 1 }, { opacity: 0 }, 0.5)
          .fromTo(".n-flood", { opacity: 0 }, { opacity: 1 }, 0.8)
          .set({}, {}, 1); // the timeline runs the full length of the scene
        return () => {
          el.dataset.navTone = "dark";
        };
      });
    },
    { scope: section },
  );

  return (
    <section className="n-doorway" ref={section} data-nav-tone="dark" aria-label="The door">
      <div className="n-stage">
        <ScenePicture
          wide="/images/door3d_wide.webp"
          tall="/images/door3d_tall.webp"
          alt="A dark corridor ending in a door, swinging open onto a neon room"
        />
        <div className="n-flood" />
        <div className="n-doorcopy">
          <div className="n-fog n-tall" />
          <div className="n-wrap n-foot-row">
            <h2 className="nr-display n-headline">
              The door
              <br />
              is open
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
