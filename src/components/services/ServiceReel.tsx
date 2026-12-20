"use client";

import Image from "next/image";
import { type CSSProperties, useRef, useState } from "react";
import { services } from "@/content/services";
import {
  clamp01,
  GLIDE,
  gsap,
  LIVE_WIDE,
  MOTION_OK,
  ScrollTrigger,
  smoothstep,
  useGSAP,
} from "@/lib/gsap";
import { jumpToService, serviceId } from "./jump";

const SLATS = 10;

/**
 * Wide screens: the services slide sideways as you scroll down. Elsewhere they stack.
 * Each one opens its blinds and lights its text as it reaches the middle of the screen.
 */
export function ServiceReel() {
  const reel = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>(".sv-panel");
      const slats = panels.map((panel) => panel.querySelectorAll<HTMLElement>(".sv-blind i"));

      /** Light each panel by how close it is to the middle of the screen. */
      const light = (sideways: boolean) => {
        const reach = sideways ? window.innerWidth * 0.62 : window.innerHeight * 0.7;
        const distances = panels.map((panel) => {
          const box = panel.getBoundingClientRect();
          return Math.abs(
            sideways
              ? box.left + box.width / 2 - window.innerWidth / 2
              : box.top + box.height / 2 - window.innerHeight / 2,
          );
        });
        panels.forEach((panel, i) => {
          const open = smoothstep(Math.max(0, 1 - distances[i] / reach));
          panel.style.setProperty("--o", open.toFixed(3));
          slats[i].forEach((slat, j) => {
            slat.style.transform = `scaleY(${(1 - clamp01(open * 1.6 - j * 0.06)).toFixed(3)})`;
          });
        });
        setActive(distances.indexOf(Math.min(...distances)));
      };
      const reset = () => {
        panels.forEach((panel) => panel.style.removeProperty("--o"));
        slats.forEach((set) => set.forEach((slat) => slat.style.removeProperty("transform")));
      };

      const media = gsap.matchMedia();
      media.add({ motion: MOTION_OK, wide: LIVE_WIDE }, (context) => {
        const { motion, wide } = context.conditions as Record<string, boolean>;
        if (wide) {
          const track = reel.current?.querySelector<HTMLElement>(".sv-track");
          if (!track) return;
          gsap.to(track, {
            x: () => document.documentElement.clientWidth - track.scrollWidth,
            ease: "none",
            onUpdate: light,
            onUpdateParams: [true],
            scrollTrigger: {
              trigger: reel.current,
              start: "top top",
              end: "bottom bottom",
              scrub: GLIDE,
              invalidateOnRefresh: true,
              onRefresh: () => light(true),
            },
          });
          // Links such as /services#sv-3: the browser can't find its own way into a pinned scene
          const followLink = () => {
            const linked = panels.findIndex((panel) => `#${panel.id}` === window.location.hash);
            if (linked >= 0) jumpToService(linked, "auto");
          };
          followLink();
          window.addEventListener("hashchange", followLink);
          return () => {
            window.removeEventListener("hashchange", followLink);
            reset();
          };
        } else if (motion) {
          ScrollTrigger.create({
            trigger: reel.current,
            onUpdate: () => light(false),
            onRefresh: () => light(false),
          });
        }
        return reset;
      });
    },
    { scope: reel },
  );

  return (
    <section
      className="sv-reel"
      aria-label="Our services"
      ref={reel}
      style={{ "--panels": services.length } as CSSProperties}
    >
      <div className="sv-stage">
        <div className="sv-track">
          {services.map((service, i) => (
            <article key={service.name} className="sv-panel" id={serviceId(i)}>
              <div className="sv-ptext">
                <span className="sv-pnum">{`0${i + 1} / 0${services.length}`}</span>
                <h2 className="sv-pname">{service.name}</h2>
                <p className="sv-pdesc">{service.text}</p>
                <ul className="sv-pdel">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="sv-pmeta">
                  <span className="cs-dot" aria-hidden="true" />
                  {service.timeline}
                </p>
              </div>
              <div className="sv-pimg">
                <Image src={service.image} alt="" fill sizes="(max-width: 1023px) 100vw, 50vw" />
                <div className="sv-blind" aria-hidden="true">
                  {Array.from({ length: SLATS }, (_, j) => (
                    <i key={j} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="sv-hud" aria-hidden="true">
          <span className="sv-count">
            <span className="sv-digits">
              <span style={{ transform: `translateY(${active * -1.2}em)` }}>
                {services.map((service, i) => (
                  <i key={service.name}>{i + 1}</i>
                ))}
              </span>
            </span>
            &nbsp;/ {services.length}
          </span>
          <span className="sv-segs">
            {services.map((service, i) => (
              <i key={service.name} className={i <= active ? "on" : undefined} />
            ))}
          </span>
          <span className="sv-hint">Keep scrolling</span>
        </div>
      </div>
    </section>
  );
}
