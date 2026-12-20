import { LIVE_WIDE } from "@/lib/gsap";

export const serviceId = (index: number) => `sv-${index + 1}`;

/** Scroll to a service, whether the reel is pinned or stacked. */
export function jumpToService(index: number, behavior: ScrollBehavior) {
  const panel = document.getElementById(serviceId(index));
  const reel = panel?.closest(".sv-reel");
  if (!panel || !reel) return;
  if (!window.matchMedia(LIVE_WIDE).matches) {
    panel.scrollIntoView({ behavior, block: "center" });
    return;
  }
  const { top, height } = reel.getBoundingClientRect();
  const last = reel.querySelectorAll(".sv-panel").length - 1;
  const along = (height - window.innerHeight) * (index / last);
  window.scrollTo({ top: window.scrollY + top + along + 2, behavior });
}
