import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/icons";
import { founders } from "@/content/about";

export function Founders() {
  return (
    <section className="ab-founders" aria-labelledby="ab-ft">
      <div className="n-wrap">
        <div className="ab-brandshead">
          <h2 className="ab-h2" id="ab-ft">
            Meet our founders
          </h2>
          <p className="ab-side">
            Two people who would rather switch something off than add one more thing.
          </p>
        </div>
        <div className="ab-fgrid">
          {founders.map((founder, i) => (
            <article key={founder.name} className="ab-fcard">
              <div className="ab-f3d">
                <span className="ab-fback" aria-hidden="true" />
                <div className="ab-fmedia">
                  <Image src={founder.image} alt="" fill sizes="(max-width: 767px) 340px, 420px" />
                  <span className="ab-fglare" aria-hidden="true" />
                </div>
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
              </div>
              <div className="ab-fmeta">
                <h3 className="ab-fname">{founder.name}</h3>
                <p className="ab-frole">{founder.role}</p>
                <p className="ab-fbio">{founder.bio}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="ab-note">Placeholder names, bios and images until your own are added.</p>
      </div>
    </section>
  );
}
