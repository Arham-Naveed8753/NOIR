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

export { gsap, ScrollTrigger, useGSAP };
