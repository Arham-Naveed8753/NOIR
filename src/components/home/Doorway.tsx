"use client";

import { useRef } from "react";
import { ScenePicture } from "@/components/ui/ScenePicture";
import { clamp01, gsap, LIVE, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { followPointer } from "@/lib/pointer";
import { mountScene } from "@/three/mount";

/** The door swings open, you walk through, and neon floods the screen and leads into "Come in". */
export function Doorway() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = section.current;
      const holder = el?.querySelector<HTMLElement>(".n-canvas");
      const copy = el?.querySelector<HTMLElement>(".n-doorcopy");
      const flood = el?.querySelector<HTMLElement>(".n-flood");
      if (!el || !holder || !copy || !flood) return;

      gsap.matchMedia().add(LIVE, () => {
        let progress = 0;
        let pointer = { x: 0, y: 0 };
        let in3d = false;

        /** 0 to 1 over a short stretch of the scene. */
        const fade = (start: number, length = 0.08) => clamp01((progress - start) / length);
        const light = () => {
          // In 3D the words wait for the door to open. The still already shows it open
          const shown = in3d ? fade(0.3) * (1 - fade(0.5)) : 1 - fade(0.5, 0.1);
          copy.style.opacity = shown.toFixed(3);
          flood.style.opacity = fade(0.8, 0.1).toFixed(3);
          el.dataset.navTone = progress > 0.84 ? "neon" : "dark";
        };

        const stage = mountScene({
          holder,
          load: async () => (await import("@/three/door")).createDoor,
          paint: (scene) => {
            scene.size(holder.clientWidth, holder.clientHeight, window.devicePixelRatio);
            scene.draw(progress, pointer.x, pointer.y);
          },
          onReady: () => {
            in3d = true;
            light();
          },
        });
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            progress = self.progress;
            light();
            stage.update();
          },
        });
        const stop = followPointer((next) => {
          pointer = next;
          stage.update();
        });
        return () => {
          stop();
          stage.destroy();
          copy.style.opacity = flood.style.opacity = "";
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
        <div className="n-fill n-canvas" aria-hidden="true" />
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
