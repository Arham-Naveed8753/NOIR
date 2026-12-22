import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { Details } from "@/components/project/Details";
import { LightsSwitch } from "@/components/project/LightsSwitch";
import { Palette } from "@/components/project/Palette";
import { ProcessSteps } from "@/components/project/ProcessSteps";
import { ProjectHero } from "@/components/project/ProjectHero";
import { ProjectRoot } from "@/components/project/ProjectRoot";
import { QuoteWords } from "@/components/project/QuoteWords";
import { ScrollGuide } from "@/components/project/ScrollGuide";
import { StatValue } from "@/components/project/StatValue";
import { ArrowRight } from "@/components/ui/icons";
import { categories, findProject, projectHref, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import "@/styles/project.css";

// Only the twelve projects exist; any other address is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const found = findProject((await params).slug);
  if (!found) return {};
  const { project } = found;
  return pageMetadata({
    title: project.title,
    description: `${project.brief} ${project.line}`,
    path: projectHref(project.slug),
    image: { url: project.image, alt: `${project.title}: ${project.note}` },
  });
}

const labelOf = (id: string) => categories.find((c) => c.id === id)?.label ?? id;
const two = (n: number) => String(n).padStart(2, "0");

/** The four stages, with week labels at about 30% and 65% of the project's timeline. */
function stagesFor(timeline: string) {
  const weeks = parseInt(timeline, 10) || 8;
  const week = (share: number) => `Week ${Math.max(2, Math.round(weeks * share))}`;
  return [
    {
      when: "Week 1",
      title: "Lights off",
      text: "Workshop, audit and one-line brief. Everything we could drop, we dropped.",
    },
    {
      when: week(0.3),
      title: "Find the one thing",
      text: "Three routes, one chosen. Tested on the people it was for.",
    },
    {
      when: week(0.65),
      title: "Light it",
      text: "Design, build and production, reviewed together every week.",
    },
    {
      when: "Launch",
      title: "Leave the rest",
      text: "Rollout, guidelines and a hand-over the team can run with.",
    },
  ];
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const found = findProject((await params).slug);
  if (!found) notFound();
  const { project, index, previous, next } = found;

  return (
    // A new project is a new page: its hero opens again
    <ProjectRoot
      key={project.slug}
      previous={projectHref(previous.slug)}
      next={projectHref(next.slug)}
    >
      <ScrollGuide />
      <ProjectHero
        title={project.title}
        image={project.image}
        number={two(index + 1)}
        total={two(projects.length)}
        category={labelOf(project.category)}
      />

      <section className="pj-over" id="pj-over" tabIndex={-1} aria-label="Overview">
        <div className="n-wrap">
          <Reveal>
            <dl className="pj-meta">
              <div>
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>{project.timeline}</dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>{project.services}</dd>
              </div>
            </dl>
          </Reveal>
          <div className="pj-cols">
            <Reveal>
              <h2 className="pj-k">The brief</h2>
              <p className="pj-p">{project.brief}</p>
            </Reveal>
            <Reveal order={1}>
              <h2 className="pj-k">What we lit</h2>
              <p className="pj-p">{project.lit}</p>
            </Reveal>
          </div>
          <Reveal>
            <p className="pj-line">
              <span className="cs-dot" aria-hidden="true" />
              <span>{project.line}</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pj-proc" id="pj-proc" tabIndex={-1} aria-labelledby="pj-pt">
        <div className="n-wrap">
          <Reveal className="pg-sechead">
            <h2 className="pg-h2" id="pj-pt">
              How it came together
            </h2>
            <p className="pg-side">{project.timeline}, from the first switch to launch day.</p>
          </Reveal>
          <ProcessSteps steps={stagesFor(project.timeline)} />
        </div>
      </section>

      <section className="pj-switch" id="pj-sw" tabIndex={-1} aria-labelledby="pj-swt">
        <div className="n-wrap">
          <Reveal className="pg-sechead">
            <h2 className="pg-h2" id="pj-swt">
              Lights off, lights on
            </h2>
            <p className="pg-side">Drag across the image to see what we changed.</p>
          </Reveal>
          <Reveal>
            <LightsSwitch image={project.image} />
          </Reveal>
        </div>
      </section>

      <section className="pj-pal" id="pj-pal" tabIndex={-1} aria-labelledby="pj-palt">
        <div className="n-wrap">
          <Reveal className="pg-sechead">
            <h2 className="pg-h2" id="pj-palt">
              The palette
            </h2>
            <p className="pg-side">
              Pulled straight from the work. Click a colour to copy its code.
            </p>
          </Reveal>
          <Reveal>
            <Palette colours={project.palette} />
          </Reveal>
        </div>
      </section>

      <section className="pj-gal" id="pj-gal" tabIndex={-1} aria-label="Details">
        <Details image={project.image} title={project.title} />
      </section>

      {project.quote && (
        <section className="pj-quote" aria-label="What the client said">
          <div className="n-wrap">
            <blockquote className="pj-q">
              <span className="pj-qmark" aria-hidden="true">
                “
              </span>
              <QuoteWords text={project.quote.text} />
            </blockquote>
            <p className="pj-qby">
              <span className="cs-dot" aria-hidden="true" />
              {project.quote.by}, {project.client}
            </p>
          </div>
        </section>
      )}

      <section className="pj-res" id="pj-res" tabIndex={-1} aria-labelledby="pj-rest">
        <div className="n-wrap">
          <h2 className="nr-sr" id="pj-rest">
            Results
          </h2>
          <Reveal className="pj-stats">
            {project.stats.map((stat, i) => (
              <div className="pj-stat" key={stat.label}>
                <StatValue value={stat.value} order={i} />
                <span className="pj-sl">{stat.label}</span>
              </div>
            ))}
          </Reveal>
          <Reveal className="pj-credits">
            <h2 className="pj-k">Credits</h2>
            <ul>
              {project.credits.map((credit) => (
                <li key={credit.role}>
                  <span>{credit.role}</span>
                  {credit.name}
                </li>
              ))}
            </ul>
          </Reveal>
          <p className="pj-note">
            Placeholder project, client, quote and results until your own are added.
          </p>
        </div>
      </section>

      <section className="pj-next" aria-label="More projects">
        <div className="n-wrap pj-prevrow">
          <Link className="pj-prev" href={projectHref(previous.slug)} data-go="">
            <span aria-hidden="true">←</span> Previous: <span>{previous.title}</span>
          </Link>
          <span className="pj-keys" aria-hidden="true">
            <kbd>←</kbd>
            <kbd>→</kbd> to move between projects
          </span>
        </div>
        <Link className="pj-nextlink" href={projectHref(next.slug)} data-go="">
          <Image className="pj-nextimg" src={next.image} alt="" fill sizes="100vw" />
          <span className="pj-nextfade" aria-hidden="true" />
          <span className="n-wrap pj-nexttext">
            <span className="pj-k">
              Next project {two(((index + 1) % projects.length) + 1)} / {two(projects.length)}
            </span>
            <span className="pj-nexttitle">{next.title}</span>
            <span className="pj-nextcat">{labelOf(next.category)}</span>
            <span className="pj-nextgo" aria-hidden="true">
              <ArrowRight />
            </span>
          </span>
        </Link>
      </section>
    </ProjectRoot>
  );
}
