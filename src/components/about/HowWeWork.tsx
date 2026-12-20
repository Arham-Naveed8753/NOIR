import { steps } from "@/content/about";

export function HowWeWork() {
  return (
    <section className="ab-how" aria-labelledby="ab-pt">
      <div className="n-wrap ab-howin">
        <div className="ab-howside">
          <h2 className="ab-h2" id="ab-pt">
            How we work
          </h2>
          <div className="ab-big" aria-hidden="true">
            <span className="ab-bigroll">
              {steps.map((step, i) => (
                <span key={step.title}>{`0${i + 1}`}</span>
              ))}
            </span>
          </div>
          <p className="ab-howcap">Three switches, flipped in order.</p>
        </div>
        <div className="ab-stepswrap">
          <span className="ab-rail" aria-hidden="true">
            <span className="ab-railfill" />
          </span>
          <ol className="ab-steps">
            {steps.map((step, i) => (
              <li key={step.title} className="ab-step is-lit">
                <span className="ab-sdot" aria-hidden="true" />
                <span className="ab-snum">{`0${i + 1}`}</span>
                <h3 className="ab-sh">{step.title}</h3>
                <p className="ab-sp">{step.text}</p>
                <ul className="ab-stags">
                  {step.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
