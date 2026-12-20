import { gsap } from "./gsap";

/**
 * Follow the mouse or pen across the window, eased. `x` and `y` run from -1 to 1 from the middle of the screen.
 * Touch is ignored. Returns a function that stops it.
 */
export function followPointer(onMove: (pointer: { x: number; y: number }) => void) {
  const pointer = { x: 0, y: 0 };
  const ease = { duration: 0.9, ease: "power3" };
  const toX = gsap.quickTo(pointer, "x", { ...ease, onUpdate: () => onMove(pointer) });
  const toY = gsap.quickTo(pointer, "y", ease);
  const move = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    toX((e.clientX / window.innerWidth) * 2 - 1);
    toY((e.clientY / window.innerHeight) * 2 - 1);
  };
  window.addEventListener("pointermove", move, { passive: true });
  return () => {
    window.removeEventListener("pointermove", move);
    toX.tween.kill();
    toY.tween.kill();
  };
}
