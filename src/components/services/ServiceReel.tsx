import Image from "next/image";
import { services } from "@/content/services";

const SLATS = 10;

export const serviceId = (index: number) => `sv-${index + 1}`;

export function ServiceReel() {
  return (
    <section className="sv-reel" aria-label="Our services">
      <div className="sv-stage">
        <div className="sv-track">
          {services.map((service, i) => (
            <article key={service.name} className="sv-panel" id={serviceId(i)}>
              <div className="sv-ptext">
                <span className="sv-pnum">{`0${i + 1} / 0${services.length}`}</span>
                <h2 className="sv-pname">{service.name}</h2>
                <p className="sv-pdesc">{service.text}</p>
                <ul className="sv-pdel">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="sv-pmeta">
                  <span className="cs-dot" aria-hidden="true" />
                  {service.timeline}
                </p>
              </div>
              <div className="sv-pimg">
                <Image src={service.image} alt="" fill sizes="(max-width: 1023px) 100vw, 50vw" />
                <div className="sv-blind" aria-hidden="true">
                  {Array.from({ length: SLATS }, (_, j) => (
                    <i key={j} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
