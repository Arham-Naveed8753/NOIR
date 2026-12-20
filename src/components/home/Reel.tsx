"use client";

import { useRef } from "react";
import { clamp01, GLIDE, gsap, LIVE, smoothstep, useGSAP } from "@/lib/gsap";
import { followPointer } from "@/lib/pointer";
import { ReelVideo } from "./ReelVideo";

/** A small tilted film that straightens, centres and grows to fill the screen. */
export function Reel() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const box = section.current?.querySelector<HTMLElement>(".n-reelbox");
      const chip = section.current?.querySelector<HTMLElement>(".n-reelchip");
      if (!box || !chip) return;

      gsap.matchMedia().add(LIVE, () => {
        const scene = { progress: 0 };
        let pointer = { x: 0, y: 0 };
        const render = () => {
          const { innerWidth: vw, innerHeight: vh } = window;
          const phone = vw < 768;
          const grown = smoothstep(clamp01((scene.progress - 0.04) / 0.72));
          const left = 1 - grown; // how much of the tilt and offset is left
          const small = phone ? 0.5 : 0.36;
          const scale = small + (1 - small) * grown;
          box.style.transform = [
            `translate3d(${left * vw * (phone ? 0.08 : 0.12)}px, ${left * vh * 0.06}px, 0)`,
            "perspective(1400px)",
            `rotateY(${left * (-16 + pointer.x * 6)}deg)`,
            `rotateX(${left * (7 - pointer.y * 4)}deg)`,
            `rotateZ(${left * -7}deg)`,
            `scale(${scale})`,
          ].join(" ");
          box.style.borderRadius = `${(20 * left) / scale}px`;
          chip.style.opacity = String(1 - clamp01((grown - 0.7) / 0.2));
        };
        gsap.to(scene, {
          progress: 1,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: "bottom bottom",
            scrub: GLIDE,
            onRefresh: render,
          },
        });
        const stop = followPointer((next) => {
          pointer = next;
          render();
        });
        return () => {
          stop();
          box.style.transform = box.style.borderRadius = chip.style.opacity = "";
        };
      });
    },
    { scope: section },
  );

  return (
    <section className="n-reel" ref={section} data-nav-tone="dark" aria-label="Showreel">
      <div className="n-reelstage">
        <h2 className="nr-display n-reelword n-reelword-a">Lit in</h2>
        <h2 className="nr-display n-reelword n-reelword-b">motion</h2>
        <div className="n-reelbox">
          <ReelVideo />
          <span className="n-reelchip">Placeholder reel</span>
        </div>
      </div>
    </section>
  );
}
