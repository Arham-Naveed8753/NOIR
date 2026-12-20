import { Button } from "@/components/ui/Button";
import { ScenePicture } from "@/components/ui/ScenePicture";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="n-hero" data-nav-tone="dark" aria-label="Opening">
      <div className="n-stage">
        <ScenePicture
          wide="/images/hero_wide.webp"
          tall="/images/hero_tall.webp"
          alt="The word NOIR as solid letters cut into slats, lit in neon pink through a blind"
          priority
        />
        <div className="n-fog" style={{ height: "44%" }} />
        <div className="n-heroband">
          <div className="n-herogrid">
            <h1 className="nr-display n-herohead">
              We choose
              <br />
              what to light
            </h1>
            <div className="n-heroside">
              <p className="n-herolede">{site.description}</p>
              <Button variant="primary" href="/contact">
                Start a project
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
