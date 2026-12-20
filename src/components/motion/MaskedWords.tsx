import { type CSSProperties, Fragment } from "react";

/** Words set in masks so a scene can raise them one by one. `from` is the first word's place in the order. */
export function MaskedWords({
  text,
  from = 0,
  step = 1,
}: {
  text: string;
  from?: number;
  step?: number;
}) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="n-rv">
        <span style={{ "--i": +(from + i * step).toFixed(2) } as CSSProperties}>{word}</span>
      </span>
    </Fragment>
  ));
}
