"use client";

import Image from "next/image";
import { type PointerEvent, useRef } from "react";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

/** The image dark and grey left of a glowing handle, in full colour right of it. Drag, or use the slider's keys. */
export function LightsSwitch({ image }: { image: string }) {
  const root = useRef<HTMLDivElement>(null);
  const off = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLSpanElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const dragging = useRef(false);
  // Once the visitor has moved it, it never moves on its own
  const touched = useRef(false);

  const set = (value: number) => {
    const v = Math.max(0, Math.min(100, value));
    if (off.current) off.current.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
    if (handle.current) handle.current.style.left = `${v}%`;
    if (range.current) range.current.value = String(Math.round(v));
  };
  const take = () => {
    touched.current = true;
    gsap.killTweensOf(sweep);
  };
  const follow = (e: PointerEvent) => {
    const box = root.current?.getBoundingClientRect();
    if (box) set(((e.clientX - box.left) / box.width) * 100);
  };

  // One sweep out and back, the first time it comes into view
  const sweep = useRef({ t: 0 }).current;
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 70%",
        once: true,
        onEnter: () => {
          if (touched.current) return;
          sweep.t = 0;
          gsap.to(sweep, {
            t: 1,
            duration: 2.4,
            ease: "power1.inOut",
            onUpdate: () => set(50 + 36 * Math.sin(sweep.t * 2 * Math.PI)),
            onComplete: () => set(50),
          });
        },
      });
      return () => gsap.killTweensOf(sweep);
    });
  });

  return (
    <div
      className="pj-ba"
      ref={root}
      onPointerDown={(e) => {
        take();
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        follow(e);
      }}
      onPointerMove={(e) => dragging.current && follow(e)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image className="pj-bai" src={image} alt="" fill sizes="(max-width: 1440px) 92vw, 1360px" />
      <div className="pj-baoff" ref={off}>
        <Image
          className="pj-bai"
          src={image}
          alt=""
          fill
          sizes="(max-width: 1440px) 92vw, 1360px"
        />
      </div>
      <span className="pj-balab pj-balab-l" aria-hidden="true">
        Lights off
      </span>
      <span className="pj-balab pj-balab-r" aria-hidden="true">
        Lights on
      </span>
      <input
        ref={range}
        className="pj-barange"
        type="range"
        min={0}
        max={100}
        defaultValue={50}
        aria-label="Lights off or on: move to compare"
        aria-valuetext="Percent of the image with the lights off"
        onFocus={take}
        onInput={(e) => {
          take();
          set(Number(e.currentTarget.value));
        }}
      />
      <span className="pj-bahandle" ref={handle} aria-hidden="true">
        <span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
          >
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </span>
    </div>
  );
}
