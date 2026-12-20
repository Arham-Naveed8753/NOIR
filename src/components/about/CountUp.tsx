"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** A number that counts up from zero the first time it comes on screen, keeping any leading zeros. */
export function CountUp({ value, order }: { value: string; order: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const counting = animate(0, Number(value), {
      duration: 1.4,
      delay: order * 0.12,
      ease: (t) => 1 - (1 - t) ** 3,
      onUpdate: (n) => (el.textContent = String(Math.round(n)).padStart(value.length, "0")),
    });
    return () => {
      counting.stop();
      el.textContent = value;
    };
  }, [inView, reduced, value, order]);

  return (
    <span className="ab-numv" ref={ref}>
      {value}
    </span>
  );
}
