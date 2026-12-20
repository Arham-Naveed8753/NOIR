"use client";

import * as m from "motion/react-m";
import { type PointerEvent, type ReactNode, useRef } from "react";
import { EASE_CURTAIN } from "@/lib/motion";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface FounderCardProps {
  order: number;
  /** What sits inside the picture frame. */
  picture: ReactNode;
  /** Layers floating in front of the picture. */
  layers: ReactNode;
  children: ReactNode;
}

const follow = { duration: 0.6, ease: "power3" };

/** A layered 3D card that sways on its own and tilts hard towards the pointer. */
export function FounderCard({ order, picture, layers, children }: FounderCardProps) {
  const card = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const tilt = useRef<((x: number, y: number, held: boolean) => void) | null>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Two poses, mixed: the idle sway, and the tilt while the pointer is on the card (held = 1)
        const sway = { x: 2, y: -5 };
        const lean = { x: 0, y: 0, held: 0 };
        const set = gsap.quickSetter(stage.current, "css");
        const render = () => {
          const idle = 1 - lean.held;
          set({
            rotationX: sway.x * idle + lean.x,
            rotationY: sway.y * idle + lean.y,
            z: 30 * lean.held,
          });
        };
        const idling = gsap.to(sway, {
          x: -2,
          y: 5,
          duration: 4.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          onUpdate: render,
        });
        // Neighbouring cards sway in opposite directions
        idling.time(4.5 * (order % 2));
        ScrollTrigger.create({
          trigger: card.current,
          onToggle: (self) => idling.paused(!self.isActive),
        });

        const toX = gsap.quickTo(lean, "x", follow);
        const toY = gsap.quickTo(lean, "y", follow);
        const toHeld = gsap.quickTo(lean, "held", follow);
        tilt.current = (x, y, held) => {
          toX(x);
          toY(y);
          toHeld(held ? 1 : 0);
        };
        return () => {
          tilt.current = null;
          [toX, toY, toHeld].forEach((to) => to.tween.kill());
          gsap.set(stage.current, { clearProps: "transform" });
        };
      });
    },
    { scope: card },
  );

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch" || !stage.current) return;
    const box = stage.current.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    tilt.current?.((0.5 - y) * 20, (x - 0.5) * 26, true);
    frame.current?.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    frame.current?.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };

  return (
    <m.article
      ref={card}
      className="ab-fcard"
      onPointerMove={onMove}
      onPointerLeave={() => tilt.current?.(0, 0, false)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -6% 0px" }}
    >
      <div className="ab-f3d" ref={stage}>
        <span className="ab-fback" aria-hidden="true" />
        <m.div
          ref={frame}
          className="ab-fmedia"
          data-reveal=""
          variants={{
            hidden: { clipPath: "inset(100% 0% 0% 0% round 10px)" },
            shown: { clipPath: "inset(0% 0% 0% 0% round 10px)" },
          }}
          transition={{ duration: 1.2, ease: EASE_CURTAIN, delay: order * 0.16 }}
        >
          {picture}
        </m.div>
        {layers}
      </div>
      {children}
    </m.article>
  );
}
