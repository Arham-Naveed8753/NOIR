"use client";

import type { CSSProperties } from "react";
import { useCopy } from "./ProjectRoot";

/** Relative luminance (WCAG) of a "#rrggbb" colour. */
function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export const ACCENT = "#ff4d97";

/** The project's colours and the NOIR accent. Hover or focus widens one; a click copies its code. */
export function Palette({ colours }: { colours: string[] }) {
  const copy = useCopy();
  const all = [...colours, ACCENT];
  return (
    <div className="pj-swatches">
      {all.map((colour, i) => {
        const hex = colour.toUpperCase();
        const style = {
          "--c": colour,
          // Black or white, whichever reads better on it
          "--t": luminance(colour) > 0.179 ? "#000" : "#fff",
        } as CSSProperties;
        return (
          <button
            key={colour + i}
            type="button"
            className="pj-sw"
            style={style}
            onClick={() => copy(hex, `Copied ${hex}`)}
          >
            <span className="nr-sr">Copy colour </span>
            <span className="pj-swl">{i === all.length - 1 ? "Accent" : `0${i + 1}`}</span>
            <span className="pj-swh">{hex}</span>
          </button>
        );
      })}
    </div>
  );
}
