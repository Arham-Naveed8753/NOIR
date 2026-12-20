"use client";

import { services } from "@/content/services";
import { jumpToService, serviceId } from "./jump";

export function ServiceChips() {
  return services.map((service, i) => (
    <a
      key={service.name}
      className="sv-chip"
      href={`#${serviceId(i)}`}
      onClick={(e) => {
        e.preventDefault();
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        jumpToService(i, reduced ? "auto" : "smooth");
      }}
    >
      <span>{`0${i + 1}`}</span>
      {service.name}
    </a>
  ));
}
