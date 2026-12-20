"use client";

import { useNavLook } from "@/components/layout/SiteShell";
import { gsap, LIVE, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Where the header sits, in px from the top. */
const NAV_LINE = 40;

/**
 * Colours the header to suit the scene behind it. Scenes say what they need with data-nav-tone and
 * data-nav-solid, and may change it as they play.
 */
export function NavTone() {
  const setLook = useNavLook();

  useGSAP(() => {
    gsap.matchMedia().add(LIVE, () => {
      const scenes = gsap.utils.toArray<HTMLElement>("[data-nav-tone]");
      let last = "";
      const update = () => {
        const scene = scenes.find((el) => {
          const box = el.getBoundingClientRect();
          return box.top <= NAV_LINE && box.bottom > NAV_LINE;
        });
        // Below the last scene is the footer
        const theme = (scene?.dataset.navTone ?? "dark") as "dark" | "light" | "neon";
        const leavingHero =
          scene === scenes[0] && scene.getBoundingClientRect().bottom < window.innerHeight - 2;
        const solid = !scene || "navSolid" in scene.dataset || leavingHero;
        const key = theme + solid;
        if (key === last) return;
        last = key;
        setLook({ theme, solid });
      };
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: update, onRefresh: update });
      // A scene's blinds can finish turning just after the scroll stops
      const changes = new MutationObserver(update);
      scenes.forEach((el) => changes.observe(el, { attributeFilter: ["data-nav-tone"] }));
      return () => {
        changes.disconnect();
        setLook(null);
      };
    });
  });

  return null;
}
