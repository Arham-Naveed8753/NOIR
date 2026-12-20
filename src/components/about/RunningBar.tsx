"use client";

import { Fragment, type ReactNode, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const SPEED = 54; // px per second

interface Item {
  name: string;
  content: ReactNode;
}

/**
 * The bar runs on its own and eases to a stop under the pointer; the name under it rolls into its logo.
 * On touch, a tap shows a logo and holds the bar, and tapping it again lets the bar run.
 */
export function RunningBar({ items, divider }: { items: Item[]; divider: ReactNode }) {
  const bar = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const run = useRef<gsap.core.Tween | null>(null);
  const [on, setOn] = useState<string | null>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const half = (track.current?.scrollWidth ?? 0) / 2;
        run.current = gsap.to(track.current, {
          xPercent: -50,
          duration: half / SPEED,
          ease: "none",
          repeat: -1,
          paused: true,
        });
        ScrollTrigger.create({
          trigger: bar.current,
          onToggle: (self) => run.current?.paused(!self.isActive),
        });
        return () => (run.current = null);
      });
    },
    { scope: bar },
  );

  const hold = (held: boolean) => {
    if (run.current)
      gsap.to(run.current, { timeScale: held ? 0 : 1, duration: 0.6, overwrite: true });
  };
  const itemAt = (target: EventTarget) =>
    (target as Element).closest<HTMLElement>(".ab-item")?.dataset.id ?? null;

  return (
    <div
      className="ab-bar"
      ref={bar}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") hold(true);
      }}
      onPointerOver={(e) => {
        if (e.pointerType !== "touch") setOn(itemAt(e.target));
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "touch") return;
        hold(false);
        setOn(null);
      }}
      onPointerUp={(e) => {
        if (e.pointerType !== "touch") return;
        const tapped = itemAt(e.target);
        const next = tapped === on ? null : tapped;
        setOn(next);
        hold(next !== null);
      }}
    >
      <div className="ab-track" ref={track}>
        {/* Two copies, so the bar can loop without a gap */}
        {[0, 1].map((copy) => (
          <ul key={copy} className="ab-list" aria-hidden={copy === 1}>
            {items.map(({ name, content }) => {
              const id = `${copy}-${name}`;
              return (
                <Fragment key={name}>
                  <li className={cx("ab-item", on === id && "is-on")} data-id={id}>
                    {content}
                  </li>
                  {divider}
                </Fragment>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
