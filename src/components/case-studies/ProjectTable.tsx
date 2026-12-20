"use client";

import { type PointerEvent, type ReactNode, useRef } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { gsap, useGSAP } from "@/lib/gsap";

/** The light table: a soft pink light follows the pointer, and over a project the cursor becomes an "Open" pill. */
export function ProjectTable({ children }: { children: ReactNode }) {
  const table = useRef<HTMLElement>(null);
  const light = useRef<HTMLSpanElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const glide = useRef<((x: number, y: number, jump: boolean) => void) | null>(null);
  const inside = useRef(false);

  useGSAP(
    () => {
      const ease = { duration: 0.35, ease: "power3" };
      const toX = gsap.quickTo(cursor.current, "x", ease);
      const toY = gsap.quickTo(cursor.current, "y", ease);
      glide.current = (x, y, jump) => {
        if (jump) {
          toX(x, x);
          toY(y, y);
        } else {
          toX(x);
          toY(y);
        }
      };
    },
    { scope: table },
  );

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || !light.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    light.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    light.current.style.opacity = "1";
    glide.current?.(x, y, !inside.current);
    inside.current = true;
    cursor.current?.classList.toggle("is-on", !!(e.target as Element).closest(".cs-link"));
  };
  const onLeave = () => {
    inside.current = false;
    if (light.current) light.current.style.opacity = "0";
    cursor.current?.classList.remove("is-on", "is-press");
  };

  return (
    <section
      className="cs-table"
      aria-label="Projects"
      ref={table}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerDown={() => cursor.current?.classList.add("is-press")}
      onPointerUp={() => cursor.current?.classList.remove("is-press")}
    >
      <span className="cs-spot" ref={light} aria-hidden="true" />
      <span className="cs-cursor" ref={cursor} aria-hidden="true">
        <span className="cs-cursor-in">
          Open
          <ArrowUpRight />
        </span>
      </span>
      {children}
    </section>
  );
}
