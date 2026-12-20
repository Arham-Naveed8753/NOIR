import type { CSSProperties } from "react";
import { MaskedWords } from "@/components/motion/MaskedWords";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

const letters = (word: string, from: number) =>
  [...word].map((letter, i) => (
    <span key={i} className="n-rv">
      <span className="n-cl" style={{ "--i": from + i } as CSSProperties}>
        {letter}
      </span>
    </span>
  ));

export function ComeIn() {
  return (
    <section className="n-contact" id="contact" data-theme="neon" aria-label="Contact">
      <div className="n-cslats" aria-hidden="true" />
      <div className="n-wrap n-pad n-cin">
        <h2 className="nr-display n-scene-type n-cometitle" aria-label="Come in">
          {letters("Come", 0)}
          <span className="n-cspace" />
          {letters("in", 4)}
        </h2>
        <div className="n-comerow">
          <p className="n-comelede">
            <MaskedWords
              text="Bring the awkward brief, the half idea, or the thing nobody will sign off. We'll tell you what we'd light first."
              from={3}
              step={0.35}
            />
          </p>
          <div className="n-comeact">
            <div className="n-capfade" style={{ "--i": 10 } as CSSProperties}>
              <span className="n-magnet">
                <Button variant="primary" href="/contact">
                  Start a project
                </Button>
              </span>
            </div>
            <span className="n-capfade n-mail" style={{ "--i": 11 } as CSSProperties}>
              {site.email}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
