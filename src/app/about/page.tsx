import { BrandBar } from "@/components/about/BrandBar";
import { CountUp } from "@/components/about/CountUp";
import { Founders } from "@/components/about/Founders";
import { HowWeWork } from "@/components/about/HowWeWork";
import { Reveal } from "@/components/motion/Reveal";
import { RevealWords } from "@/components/motion/RevealWords";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { numbers } from "@/content/about";
import { pageMetadata } from "@/lib/seo";
import "@/styles/about.css";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "NOIR® is a creative studio of designers, directors and developers. We start with the lights off, then switch on only what matters.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="ab-head" aria-label="About us">
        <div className="n-wrap ab-headin">
          <Eyebrow>About us</Eyebrow>
          <h1 className="ab-h1" aria-label="A studio that works in the dark.">
            <RevealWords words="A STUDIO THAT WORKS IN THE DARK." highlight="DARK." />
          </h1>
          <p className="ab-lede">
            NOIR® is a creative studio of designers, directors and developers. We start every
            project with the lights off, then switch on only what matters.
          </p>
        </div>
      </section>
      <section aria-label="The studio in numbers">
        <Reveal className="n-wrap ab-numsin">
          {numbers.map((number, i) => (
            <div key={number.label} className="ab-num">
              <CountUp value={number.value} order={i} />
              <span className="ab-numl">{number.label}</span>
            </div>
          ))}
        </Reveal>
      </section>
      <Founders />
      <BrandBar />
      <HowWeWork />
      <section className="ab-cta" aria-label="Start a project">
        <Reveal className="n-wrap ab-ctain">
          <h2 className="ab-h2 ab-ctat">Your name on the bar next?</h2>
          <Button variant="primary" href="/contact">
            Start a project
          </Button>
        </Reveal>
      </section>
    </>
  );
}
