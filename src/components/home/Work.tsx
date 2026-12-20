import Image from "next/image";
import type { CSSProperties } from "react";
import { MaskedWords } from "@/components/motion/MaskedWords";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { featured, type FeaturedProject } from "@/content/home";

/** Place in a caption's entrance order. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

function Intro() {
  return (
    <div className="n-scene n-workintro">
      <div className="n-wrap n-introgrid">
        <p className="n-capfade n-introeyebrow" style={order(0)}>
          Selected work
        </p>
        <h2 className="nr-display n-introtitle">
          <MaskedWords text="Our projects" from={1} />
        </h2>
        <ol className="n-idx">
          {featured.map((project, i) => (
            <li key={project.title} className="n-idxrow n-capfade" style={order(4 + i)}>
              <span className="n-idxnum">{`0${i + 1}`}</span>
              <span className="n-idxname">{project.title}</span>
              <span className="n-idxkind">{project.kind}</span>
            </li>
          ))}
        </ol>
        <p className="n-capfade n-introcue" style={order(8)}>
          Four placeholder projects until your own arrive. Keep scrolling to open each one.
        </p>
      </div>
    </div>
  );
}

function ProjectScene({ project, number }: { project: FeaturedProject; number: number }) {
  const after = project.title.split(" ").length + 1;
  return (
    <article className="n-scene n-proj" aria-label={`Project 0${number}: ${project.title}`}>
      <Image
        className="n-fill n-projimg"
        src={project.image}
        alt={project.alt}
        fill
        sizes="100vw"
        quality={90}
        style={{ objectPosition: project.focus }}
      />
      <div className="n-fog" />
      <div className="n-topfog" />
      <div className="n-wrap n-foot-row">
        <div className="n-caption">
          <div className="n-capfade" style={order(0)}>
            <Badge>Placeholder project</Badge>
          </div>
          <h2 className="nr-display n-title">
            <MaskedWords text={project.title} from={1} />
          </h2>
          <p className="n-capfade n-credit" style={order(after)}>
            {project.credit}
          </p>
        </div>
        <div className="n-capfade" style={order(after + 1)}>
          <Button
            variant="light"
            href="/case-studies"
            aria-label={`Open case study: ${project.title}`}
          >
            Open case study
          </Button>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section className="n-work" id="work" aria-label="Our projects">
      <div className="n-stage n-workstage">
        <Intro />
        {featured.map((project, i) => (
          <ProjectScene key={project.title} project={project} number={i + 1} />
        ))}
        <div className="n-scene n-lights" data-theme="light">
          <div className="n-wrap n-lightsin">
            <h2 className="nr-display n-scene-type">Lights on</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
