"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { ScenePicture } from "@/components/ui/ScenePicture";
import { site } from "@/content/site";
import { gsap, LIVE, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { followPointer } from "@/lib/pointer";
import { mountScene } from "@/three/mount";

/** The word NOIR in blind light. Scrolling twists its slats and sweeps the lamp across. */
export function Hero() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = section.current;
      const holder = el?.querySelector<HTMLElement>(".n-canvas");
      const band = el?.querySelector<HTMLElement>(".n-heroband");
      if (!el || !holder || !band) return;

      gsap.matchMedia().add(LIVE, () => {
        const state = { progress: 0, intro: 0 };
        let pointer = { x: 0, y: 0 };

        const stage = mountScene({
          holder,
          load: async () => (await import("@/three/hero")).createHero,
          paint: (scene) => {
            // The word sits in the space between the header and the headline
            const box = holder.getBoundingClientRect();
            const margin = box.width < 768 ? 24 : 40;
            const header = document.querySelector(".nr-nav")?.clientHeight ?? 0;
            scene.size(box.width, box.height, window.devicePixelRatio, {
              top: header + margin / 2,
              bottom: band.getBoundingClientRect().top - box.top - margin,
              margin,
            });
            scene.draw(state.progress, state.intro, pointer.x, pointer.y);
          },
          onReady: () => {
            gsap.to(state, { intro: 1, duration: 1.2, ease: "power2.out", onUpdate: stage.update });
          },
          // Nothing to play: the still takes one screen, not a long pinned scene
          onFail: () => {
            el.dataset.flat = "";
            ScrollTrigger.refresh();
          },
        });

        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          onUpdate: ({ progress }) => {
            state.progress = progress;
            stage.update();
          },
          onRefresh: stage.update,
        });
        const stop = followPointer((next) => {
          pointer = next;
          stage.update();
        });
        return () => {
          stop();
          gsap.killTweensOf(state);
          stage.destroy();
          delete el.dataset.flat;
        };
      });
    },
    { scope: section },
  );

  return (
    <section className="n-hero" ref={section} data-nav-tone="dark" aria-label="Opening">
      <div className="n-stage">
        <ScenePicture
          wide="/images/hero_wide.webp"
          tall="/images/hero_tall.webp"
          alt="The word NOIR as solid letters cut into slats, lit in neon pink through a blind"
          priority
        />
        <div className="n-fill n-canvas" aria-hidden="true" />
        <div className="n-fog" style={{ height: "44%" }} />
        <div className="n-heroband">
          <div className="n-herogrid">
            <h1 className="nr-display n-herohead">
              We choose
              <br />
              what to light
            </h1>
            <div className="n-heroside">
              <p className="n-herolede">{site.description}</p>
              <Button variant="primary" href="/contact">
                Start a project
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
