import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="cs-eyebrow">
      <span className="cs-dot" aria-hidden="true" />
      {children}
    </p>
  );
}
