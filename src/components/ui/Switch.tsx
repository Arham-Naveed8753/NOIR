import type { InputHTMLAttributes } from "react";
import { cx } from "@/lib/cx";

interface SwitchProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Switch({ label, className, ...rest }: SwitchProps) {
  return (
    <label className={cx("nr-switch", className)}>
      <input type="checkbox" role="switch" {...rest} />
      <span className="nr-switch-track" aria-hidden="true">
        <span className="nr-switch-thumb" />
      </span>
      <span>{label}</span>
    </label>
  );
}
