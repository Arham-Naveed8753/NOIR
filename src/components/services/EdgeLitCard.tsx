"use client";

import type { PointerEvent, ReactNode } from "react";

const lightEdge = (e: PointerEvent<HTMLElement>) => {
  const card = e.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - box.left}px`);
  card.style.setProperty("--my", `${e.clientY - box.top}px`);
};

/** A card whose pink edge light follows the pointer. */
export function EdgeLitCard({ className, children }: { className: string; children: ReactNode }) {
  return (
    <article className={className} onPointerMove={lightEdge}>
      {children}
    </article>
  );
}
