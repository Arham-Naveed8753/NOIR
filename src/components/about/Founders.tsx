import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";
import { founders } from "@/content/about";
import { FounderCard } from "./FounderCard";

export function Founders() {
  return (
    <section className="ab-founders" aria-labelledby="ab-ft">
      <div className="n-wrap">
        <Reveal className="ab-brandshead">
          <h2 className="ab-h2" id="ab-ft">
            Meet our founders
          </h2>
          <p className="ab-side">
            Two people who would rather switch something off than add one more thing.
          </p>
        </Reveal>
        <div className="ab-fgrid">
          {founders.map((founder, i) => (
            <FounderCard
              key={founder.name}
              order={i}
              picture={
                <>
                  <Image src={founder.image} alt="" fill sizes="(max-width: 767px) 340px, 420px" />
                  <span className="ab-fglare" aria-hidden="true" />
                </>
              }
              layers={
                <>
                  <span className="ab-fidx">{`0${i + 1} / 0${founders.length}`}</span>
                  <div className="ab-fsoc">
                    {founder.links.map((link) => (
                      <a
                        key={link.label}
                        className="ab-fpill"
                        href={link.href}
                        aria-label={`${founder.name} on ${link.label}`}
                      >
                        {link.label}
                        <span>
                          <ArrowUpRight />
                        </span>
                      </a>
                    ))}
                  </div>
                </>
              }
            >
              <div className="ab-fmeta">
                <h3 className="ab-fname">{founder.name}</h3>
                <p className="ab-frole">{founder.role}</p>
                <p className="ab-fbio">{founder.bio}</p>
              </div>
            </FounderCard>
          ))}
        </div>
        <p className="ab-note">Placeholder names, bios and images until your own are added.</p>
      </div>
    </section>
  );
}
