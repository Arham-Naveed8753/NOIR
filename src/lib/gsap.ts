/**
 * The one place GSAP is set up. Import gsap, ScrollTrigger and useGSAP from here, never from the packages.
 *
 * GSAP owns scroll-driven scenes, pinning and timelines. Framer Motion owns component state (menu, reveals,
 * hover, layout). Never let both animate the same property of the same element.
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);
// Phone address bars showing and hiding must not re-measure pinned scenes
ScrollTrigger.config({ ignoreMobileResize: true });
// Text can change size when the web fonts arrive
if (typeof document !== "undefined") document.fonts.ready.then(() => ScrollTrigger.refresh());

/** Seconds a scroll scene takes to catch up with the page, so wheel steps glide. */
export const GLIDE = 0.6;

/** When things may move at all. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * When the pinned scenes run. The stylesheets use the same conditions (search for "scripting: enabled"),
 * so the right layout is there before any script runs. Keep them in step.
 */
export const LIVE = `${MOTION_OK} and (scripting: enabled) and (max-height: 1799px)`;
export const LIVE_WIDE = `${LIVE} and (min-width: 1024px)`;

export const clamp01 = gsap.utils.clamp(0, 1);
export const smoothstep = (t: number) => t * t * (3 - 2 * t);

export { gsap, ScrollTrigger, useGSAP };
