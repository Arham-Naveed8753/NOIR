"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** A result that counts up once when it arrives, keeping its prefix, suffix and decimals: "+62%", "1.2M", "3×". */
export function StatValue({ value, order }: { value: string; order: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const parts = /^([^0-9]*)([0-9.]+)(.*)$/.exec(value);
    if (!el || !inView || reduced || !parts) return;
    const [, before, number, after] = parts;
    const decimals = number.split(".")[1]?.length ?? 0;
    const counting = animate(0, Number(number), {
      duration: 1.3,
      delay: order * 0.14,
      ease: (t) => 1 - (1 - t) ** 3,
      onUpdate: (n) => (el.textContent = before + n.toFixed(decimals) + after),
    });
    return () => {
      counting.stop();
      el.textContent = value;
    };
  }, [inView, reduced, value, order]);

  return (
    <span className="pj-sv" ref={ref}>
      {value}
    </span>
  );
}
