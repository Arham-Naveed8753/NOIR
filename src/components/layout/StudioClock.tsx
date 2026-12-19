"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const format = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: site.timeZone,
});

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
};

/** The studio's local time. The static HTML holds a blank clock; the browser fills it in. */
export function StudioClock() {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => "--:--",
  );
  return <span>{time}</span>;
}
