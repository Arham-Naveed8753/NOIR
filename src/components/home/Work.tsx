"use client";

import Image from "next/image";
import { type CSSProperties, useRef } from "react";
import { MaskedWords } from "@/components/motion/MaskedWords";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { featured, type FeaturedProject } from "@/content/home";
import { projectHref } from "@/content/projects";
import { clamp01, GLIDE, gsap, LIVE, smoothstep, useGSAP } from "@/lib/gsap";

/** Place in a caption's entrance order. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

function Intro() {
  return (
    <div className="n-scene n-workintro">
      <div className="n-wrap n-introgrid" data-caption="">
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
      <div className="n-wrap n-foot-row" data-caption="">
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
            href={projectHref(project.slug)}
            aria-label={`Open case study: ${project.title}`}
          >
            Open case study
          </Button>
        </div>
      </div>
    </article>
  );
}

/** The counter and progress bar over the four projects. */
function Counter() {
  return (
    <div className="n-workhud" aria-hidden="true">
      <div className="n-wrap n-hudrow">
        <span>Our projects</span>
        <span className="n-count">
          0
          <span className="n-digits">
            <span>
              {featured.map((project, i) => (
                <i key={project.title}>{i + 1}</i>
              ))}
            </span>
          </span>
          &nbsp;/&nbsp;{`0${featured.length}`}
        </span>
      </div>
      <div className="n-wrap n-hudbar">
        {featured.map((project) => (
          <span key={project.title}>
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}

/** The scenes after the intro: four projects, then the lights. */
const OPENINGS = featured.length + 1;
/** Screens' worth of progress: one per opening, and a short rest at the end. */
const LENGTH = OPENINGS + 0.1;
/** How far the last slat turns behind the first. */
const STAGGER = 0.55;

/** A clip shape of `count` slats turning open one after another, top to bottom. */
function blindShape(open: number, count: number) {
  const points: string[] = [];
  for (let k = 0; k < count; k++) {
    const turned = smoothstep(clamp01(open * (1 + STAGGER) - (STAGGER * k) / (count - 1)));
    const top = (((k + (1 - turned) / 2) / count) * 100).toFixed(3);
    const bottom = (((k + (1 + turned) / 2) / count) * 100).toFixed(3);
    points.push(`0% ${top}%`, `100% ${top}%`, `100% ${bottom}%`, `0% ${bottom}%`);
  }
  return `polygon(${points.join(",")})`;
}

/** Each scene opens over the last through a blind. The last one switches the lights on. */
export function Work() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = section.current;
      if (!el) return;
      const layers = gsap.utils.toArray<HTMLElement>(".n-scene").map((scene) => ({
        scene,
        image: scene.querySelector<HTMLElement>(".n-projimg"),
        caption: scene.querySelector<HTMLElement>("[data-caption]"),
      }));
      const hud = el.querySelector<HTMLElement>(".n-workhud");
      const digits = el.querySelector<HTMLElement>(".n-digits > span");
      const bars = gsap.utils.toArray<HTMLElement>(".n-hudbar i");

      gsap.matchMedia().add(LIVE, () => {
        const reel = { progress: 0 };
        /** Progress from 0 to 1 over `length` scenes, starting `start` scenes in. */
        const part = (start: number, length: number) =>
          clamp01((reel.progress * LENGTH - start) / length);

        const render = () => {
          const slats = window.innerWidth < 768 ? 8 : 12;
          const open = layers.map((_, i) => (i === 0 ? 1 : part(i - 1 + 0.16, 0.62)));
          const active = open.findLastIndex((o) => o >= 0.5);

          layers.forEach(({ scene, image, caption }, i) => {
            const covered = open[i + 1] ?? 0;
            // Shut or fully covered scenes are hidden, which also keeps their links out of the tab order
            scene.style.visibility = open[i] <= 0 || covered >= 1 ? "hidden" : "";
            scene.style.clipPath = open[i] > 0 && open[i] < 1 ? blindShape(open[i], slats) : "";
            if (image) {
              const hold = part(i - 1 + 0.78, 1);
              const scale = 1.16 - 0.12 * smoothstep(open[i]) - 0.04 * hold;
              image.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${((0.5 - hold) * 1.6).toFixed(3)}%, 0)`;
            }
            caption?.classList.toggle("is-on", open[i] >= 0.985 && covered < 0.3);
          });

          const box = el.getBoundingClientRect();
          const pinned = box.top <= 1 && box.bottom >= window.innerHeight - 1;
          const onProject = active >= 1 && active <= featured.length;
          hud?.classList.toggle("is-on", onProject && pinned);
          if (digits && onProject) digits.style.transform = `translateY(${1 - active}em)`;
          bars.forEach((bar, i) => {
            bar.style.transform = `scaleX(${part(i + 0.16, 1).toFixed(4)})`;
          });
          el.dataset.navTone = open[OPENINGS] > 0.5 ? "light" : "dark";
        };

        gsap.to(reel, {
          progress: 1,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: GLIDE,
            onRefresh: render,
            onToggle: render,
          },
        });

        return () => {
          layers.forEach(({ scene, image, caption }) => {
            scene.style.visibility = scene.style.clipPath = "";
            if (image) image.style.transform = "";
            caption?.classList.remove("is-on");
          });
          el.dataset.navTone = "dark";
        };
      });
    },
    { scope: section },
  );

  return (
    <section
      className="n-work"
      id="work"
      ref={section}
      data-nav-tone="dark"
      aria-label="Our projects"
    >
      <div className="n-stage n-workstage">
        <Intro />
        {featured.map((project, i) => (
          <ProjectScene key={project.title} project={project} number={i + 1} />
        ))}
        <div className="n-scene n-lights" data-theme="light">
          <div className="n-wrap n-lightsin" data-caption="">
            <h2 className="nr-display n-scene-type">Lights on</h2>
          </div>
        </div>
        <Counter />
      </div>
    </section>
  );
}
