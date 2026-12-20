import { PageHead } from "@/components/layout/PageHead";
import { Reveal } from "@/components/motion/Reveal";
import { EdgeLitCard } from "@/components/services/EdgeLitCard";
import { ServiceChips } from "@/components/services/ServiceChips";
import { ServiceReel } from "@/components/services/ServiceReel";
import { Button } from "@/components/ui/Button";
import { engagements } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import "@/styles/services.css";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Brand identity, digital and web, film and motion, campaigns, packaging, editorial and print.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHead
        eyebrow="Services"
        title="What we light."
        highlight="LIGHT."
        after={
          <Reveal as="nav" className="sv-chips" aria-label="Jump to a service">
            <ServiceChips />
          </Reveal>
        }
      >
        Six things we do well. Most projects mix two or three; every one starts with the same
        question: what should people see first?
      </PageHead>
      <ServiceReel />
      <section className="sv-engs" aria-labelledby="sv-et">
        <div className="n-wrap">
          <Reveal className="pg-sechead">
            <h2 className="pg-h2" id="sv-et">
              Ways to work together
            </h2>
            <p className="pg-side">
              Pick the shape that fits the problem. We&apos;ll tell you honestly if it&apos;s the
              wrong one.
            </p>
          </Reveal>
          <div className="sv-enggrid">
            {engagements.map((engagement, i) => (
              <Reveal key={engagement.name} order={i}>
                <EdgeLitCard className="sv-eng">
                  <p className="sv-englen">{engagement.length}</p>
                  <h3 className="sv-engname">{engagement.name}</h3>
                  <p className="sv-engdesc">{engagement.text}</p>
                  <ul className="sv-englist">
                    {engagement.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </EdgeLitCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="pg-cta" aria-label="Start a project">
        <Reveal className="n-wrap pg-ctain">
          <h2 className="pg-h2 pg-ctat">Not sure which one you need?</h2>
          <Button variant="primary" href="/contact">
            Tell us the problem
          </Button>
        </Reveal>
      </section>
    </>
  );
}
