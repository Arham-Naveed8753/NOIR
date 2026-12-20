import { WidthRow } from "@/components/ui/WidthRow";
import { homeServices } from "@/content/home";

export function WhatWeDo() {
  return (
    <section className="n-do" id="do" data-theme="light" aria-label="What we do">
      <div className="n-wrap n-doin">
        <p className="body-large n-dolede">
          Four things, usually together. Each one starts with the same question: what should people
          see first?
        </p>
        <div className="n-rows">
          {homeServices.map((service, i) => (
            <WidthRow key={service.title} title={service.title} num={`0${i + 1}`} lit={i === 0}>
              {service.text}
            </WidthRow>
          ))}
        </div>
      </div>
    </section>
  );
}
