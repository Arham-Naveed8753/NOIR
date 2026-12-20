import { statement } from "@/content/home";
import { cx } from "@/lib/cx";

export function Statement() {
  return (
    <section className="n-read" aria-label="What we believe">
      <div className="n-readstage">
        <p className="n-readlabel">Our approach</p>
        <p className="n-strip nr-display">
          {statement.map(({ text, look }, i) => (
            <span
              key={i}
              className={cx(
                "n-w is-lit",
                look === "slats" && "n-dark",
                look === "lamp" && "n-lamp",
              )}
            >
              {text}{" "}
            </span>
          ))}
        </p>
        <div className="n-readbar" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
