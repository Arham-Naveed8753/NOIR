"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap } from "@/lib/gsap";

const MAX_SPEED = 2600; // px per second
const AHEAD = 0.6; // how far the target may run ahead of the page, in screens
const EASE = 0.12; // per frame at 60fps

/**
 * Wheel and trackpad scrolling glide at a capped speed, so a hard flick can't skip a section.
 * Touch, keyboard and the scrollbar keep native behaviour. Runs on GSAP's ticker, in step with ScrollTrigger.
 */
export function SpeedLimitedScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let target = window.scrollY;
    let current = window.scrollY;
    let gliding = false;

    const tick = (_time: number, deltaMs: number) => {
      const dt = Math.min(0.05, deltaMs / 1000);
      const distance = target - current;
      const limit = MAX_SPEED * dt;
      const step = Math.max(-limit, Math.min(limit, distance * EASE * dt * 60));
      current = Math.abs(distance) < 0.5 ? target : current + step;
      window.scrollTo(0, current);
      if (current === target) stop();
    };
    const stop = () => {
      gliding = false;
      gsap.ticker.remove(tick);
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || reduced.matches || e.defaultPrevented) return;
      const el = e.target;
      if (el instanceof Element && el.closest("textarea, .n-menu, [data-native-scroll]")) return;
      e.preventDefault();
      if (document.documentElement.hasAttribute("data-menu-open")) return;

      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      const delta = Math.max(-160, Math.min(160, e.deltaY * unit));
      if (!gliding) current = target = window.scrollY;
      const ahead = window.innerHeight * AHEAD;
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(maxY, target + delta, current + ahead));
      target = Math.max(target, current - ahead, 0);
      if (!gliding) {
        gliding = true;
        gsap.ticker.add(tick);
      }
    };
    // Scrollbar, keyboard or a page change mid-glide: stop gliding and follow
    const onScroll = () => {
      if (gliding && Math.abs(window.scrollY - current) > 3) stop();
      if (!gliding) current = target = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Fetch lazy images shortly after each page loads, so they're ready before they arrive on screen
  useEffect(() => {
    const id = setTimeout(() => {
      document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
        img.loading = "eager";
      });
    }, 1200);
    return () => clearTimeout(id);
  }, [pathname]);

  return null;
}
