"use client";

import { useEffect, useRef } from "react";

/** The showreel. Loads and plays only near the screen; with reduced motion it waits behind controls. */
export function ReelVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    const update = () => {
      video.controls = reduced.matches;
      if (near && !reduced.matches) video.play().catch(() => (video.controls = true));
      else video.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        update();
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(video);
    reduced.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="n-reelvideo"
      src="/video/reel.mp4"
      poster="/video/poster.webp"
      muted
      loop
      playsInline
      preload="none"
      aria-label="Showreel: the NOIR letters twisting in neon light, four project scenes, and a walk through a lit door"
    />
  );
}
