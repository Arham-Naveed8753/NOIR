"use client";

import { clamp01, gsap, LIVE, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** On the home page the shared footer's columns rise in and its wordmark opens through a blind. */
export function FooterEntrance() {
  useGSAP(() => {
    const footer = document.querySelector<HTMLElement>(".n-fwrap");
    const mark = footer?.querySelector<HTMLElement>(".n-fmark");
    if (!footer || !mark) return;

    gsap.matchMedia().add(LIVE, () => {
      footer.dataset.caption = "";
      mark.classList.add("nr-blind");
      ScrollTrigger.create({
        trigger: footer,
        start: "top 85%",
        onEnter: () => footer.classList.add("is-on"),
      });
      ScrollTrigger.create({
        trigger: footer,
        start: "top bottom",
        onLeaveBack: () => footer.classList.remove("is-on"),
      });

      const openBlind = () => {
        const box = mark.getBoundingClientRect();
        const open = clamp01(0.05 + (window.innerHeight - box.top) / (box.height * 0.95));
        mark.style.setProperty("--open", open.toFixed(4));
        // Fully open: drop the mask, which can leave hairlines between slats
        mark.style.maskImage = mark.style.webkitMaskImage = open >= 0.995 ? "none" : "";
      };
      ScrollTrigger.create({
        trigger: mark,
        end: "max",
        onUpdate: openBlind,
        onRefresh: openBlind,
      });

      return () => {
        delete footer.dataset.caption;
        footer.classList.remove("is-on");
        mark.classList.remove("nr-blind");
        mark.removeAttribute("style");
        mark.style.overflow = "hidden";
      };
    });
  });

  return null;
}
