"use client";

import { useRef, useState } from "react";
import { WidthRow } from "@/components/ui/WidthRow";
import { homeServices } from "@/content/home";
import { gsap, LIVE, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * One row is in focus at a time: the row under the mouse, otherwise the row at the reading line.
 * The focus moves only once the line is well inside another row, so it never flickers between two.
 */
export function WhatWeDo() {
  const rows = useRef<HTMLDivElement>(null);
  const [read, setRead] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const lit = hovered ?? read;

  useGSAP(
    () => {
      gsap.matchMedia().add(LIVE, () => {
        const items = gsap.utils.toArray<HTMLElement>(".nr-row");
        const update = () => {
          const line = window.innerHeight * (window.innerWidth < 768 ? 0.56 : 0.5);
          const boxes = items.map((row) => row.getBoundingClientRect());
          setRead((current) => {
            if (line < boxes[0].top) return 0;
            if (line > boxes[boxes.length - 1].bottom) return boxes.length - 1;
            const inside = boxes.findIndex((b) => line >= b.top + 14 && line <= b.bottom - 14);
            return inside < 0 ? current : inside;
          });
        };
        ScrollTrigger.create({ trigger: rows.current, onUpdate: update, onRefresh: update });
        return () => setRead(0);
      });
    },
    { scope: rows },
  );

  return (
    <section
      className="n-do"
      id="do"
      data-nav-tone="light"
      data-nav-solid=""
      data-theme="light"
      aria-label="What we do"
    >
      <div className="n-wrap n-doin">
        <p className="body-large n-dolede">
          Four things, usually together. Each one starts with the same question: what should people
          see first?
        </p>
        <div
          className="n-rows"
          ref={rows}
          onPointerOver={(e) => {
            if (e.pointerType === "touch") return;
            const row = (e.target as Element).closest(".nr-row");
            const index = row ? [...e.currentTarget.children].indexOf(row) : -1;
            setHovered(index < 0 ? null : index);
          }}
          onPointerLeave={() => setHovered(null)}
        >
          {homeServices.map((service, i) => (
            <WidthRow key={service.title} title={service.title} num={`0${i + 1}`} lit={i === lit}>
              {service.text}
            </WidthRow>
          ))}
        </div>
      </div>
    </section>
  );
}
