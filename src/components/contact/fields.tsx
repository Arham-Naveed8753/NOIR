import type { ReactNode } from "react";
import { Tick } from "@/components/ui/icons";
import { cx } from "@/lib/cx";

interface QuestionProps {
  id: string;
  number: number;
  question: string;
  hint?: string;
  active: boolean;
  done: boolean;
  bad?: boolean;
  children: ReactNode;
}

/** One numbered question on the rail. Its number turns into a tick once answered. */
export function Question({
  id,
  number,
  question,
  hint,
  active,
  done,
  bad,
  children,
}: QuestionProps) {
  return (
    <div
      className={cx("ct-row", active && "is-active", done && "is-done", bad && "is-bad")}
      data-row={id}
    >
      <div className="ct-rowhead">
        <span className="ct-num" aria-hidden="true">
          <span className="ct-numtxt">{`0${number}`}</span>
          <span className="ct-tick">
            <Tick />
          </span>
        </span>
        <div>
          <p className="ct-q" id={`q-${id}`}>
            {question}
          </p>
          {hint && (
            <p className="ct-hint" id={`h-${id}`}>
              {hint}
            </p>
          )}
        </div>
      </div>
      <div className="ct-rowbody">{children}</div>
    </div>
  );
}

interface ChipsProps {
  id: string;
  options: readonly string[];
  picked: readonly string[];
  bad?: boolean;
  onPick: (option: string) => void;
}

/** Answers that switch on like lamps. */
export function Chips({ id, options, picked, bad, onPick }: ChipsProps) {
  return (
    <span
      className={cx("ct-chips", bad && "is-bad")}
      role="group"
      aria-labelledby={`q-${id}`}
      aria-describedby={bad ? "contact-error" : undefined}
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className="ct-chip"
          aria-pressed={picked.includes(option)}
          onClick={() => onPick(option)}
        >
          <span className="ct-lamp" aria-hidden="true" />
          {option}
        </button>
      ))}
    </span>
  );
}
