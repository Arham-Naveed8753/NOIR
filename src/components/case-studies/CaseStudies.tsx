"use client";

import { domMax, LazyMotion, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { type CSSProperties, type MouseEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { categories, type CategoryId, projects } from "@/content/projects";
import { EASE_OUT } from "@/lib/motion";
import { caption, CLOSING, picture } from "./motion";
import { ProjectTable } from "./ProjectTable";

type Filter = "all" | CategoryId;

const labelOf = Object.fromEntries(categories.map((c) => [c.id, c.label])) as Record<
  CategoryId,
  string
>;

const filters: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All work", count: projects.length },
  ...categories.map((c) => ({
    ...c,
    count: projects.filter((p) => p.category === c.id).length,
  })),
];

/** Layout rhythm: [columns of 12, height], by position among the projects showing. */
const RHYTHM = [
  [7, "l"],
  [5, "l"],
  [4, "s"],
  [4, "s"],
  [4, "s"],
  [5, "l"],
  [7, "l"],
  [6, "m"],
  [6, "m"],
  [4, "s"],
  [4, "s"],
  [4, "s"],
] as const;

function rhythm(index: number, total: number) {
  const place = index % RHYTHM.length;
  // A project alone in its run takes the whole row
  if (total - (index - place) === 1) return { span: 12, height: "l" };
  const [span, height] = RHYTHM[place];
  return { span, height };
}

const matching = (filter: Filter) =>
  projects.filter((p) => filter === "all" || p.category === filter);

const two = (n: number) => String(n).padStart(2, "0");

export function CaseStudies() {
  const [filter, setFilter] = useState<Filter>("all");
  const title = filters.find((f) => f.id === filter)?.label;
  // The projects on the table. After a click they lag behind `filter` while the blinds close over the ones leaving.
  const [lit, setLit] = useState<Filter>("all");
  // False until the first click: the page's own entrance differs from a filter change
  const [switched, setSwitched] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reduced = useReducedMotion();
  useEffect(() => () => clearTimeout(timer.current), []);

  const shown = matching(lit);
  const staying = new Set(matching(filter));
  const leaving = shown.filter((p) => !staying.has(p));

  const pick = (next: Filter, e: MouseEvent<HTMLButtonElement>) => {
    if (next === filter) return;
    setFilter(next);
    setSwitched(true);
    clearTimeout(timer.current);
    const keep = new Set(matching(next));
    if (reduced || shown.every((p) => keep.has(p))) setLit(next);
    else timer.current = setTimeout(() => setLit(next), CLOSING * 1000);

    // On narrow screens the switches scroll sideways: bring the chosen one to the middle
    const button = e.currentTarget;
    const bar = button.parentElement;
    if (bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({
        left: button.offsetLeft - (bar.clientWidth - button.offsetWidth) / 2,
        behavior: reduced ? "auto" : "smooth",
      });
    }
  };

  return (
    // Layout animations need the full feature set
    <LazyMotion features={domMax} strict>
      <section className="cs-head" aria-label="Case studies">
        <div className="n-wrap cs-headin">
          <Eyebrow>Case studies</Eyebrow>
          <h1 className="cs-h1">
            <m.span
              key={title}
              className="cs-h1in"
              data-reveal=""
              initial={switched ? { y: "100%", skewY: 6, opacity: 0 } : { y: "100%" }}
              animate={{ y: "0%", skewY: 0, opacity: 1 }}
              transition={{
                duration: switched ? 0.85 : 1.1,
                delay: switched ? 0 : 0.1,
                ease: EASE_OUT,
              }}
            >
              {title}
            </m.span>
          </h1>
          <div className="cs-intro">
            <p className="cs-lede">
              Twelve projects under one roof. Pick a kind of work and we&apos;ll switch the rest
              off.
            </p>
            <p className="cs-meter" aria-live="polite">
              <span className="cs-bulbs" aria-hidden="true">
                {projects.map((project, i) => (
                  <i key={project.title} className={i < shown.length ? "on" : undefined} />
                ))}
              </span>
              <span>{`${shown.length} of ${projects.length} lit`}</span>
            </p>
          </div>
        </div>
      </section>

      {/* layoutRoot: the bar is sticky, so the highlight is measured against it and not the page */}
      <m.div className="cs-barwrap" layoutRoot>
        <div className="n-wrap">
          <m.div
            className="cs-filter"
            role="group"
            aria-label="Filter projects by category"
            layoutScroll
          >
            {filters.map(({ id, label, count }) => (
              <button
                key={id}
                type="button"
                className="cs-sw"
                aria-pressed={filter === id}
                onClick={(e) => pick(id, e)}
              >
                {filter === id && (
                  <m.span
                    className="cs-glide"
                    layoutId="cs-glide"
                    style={{ borderRadius: 999 }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                    aria-hidden="true"
                  />
                )}
                <span className="cs-lamp" aria-hidden="true" />
                <span>{label}</span>
                <span className="cs-count">{two(count)}</span>
              </button>
            ))}
          </m.div>
        </div>
      </m.div>

      <ProjectTable>
        <div className="n-wrap">
          <div className="cs-grid">
            {shown.map((project, i) => {
              const { span, height } = rhythm(i, shown.length);
              const out = leaving.indexOf(project);
              const delay = out < 0 ? i * 0.055 : out * 0.04;
              const blinds = {
                custom: delay,
                initial: switched ? "shut" : false,
                animate: out < 0 ? "open" : "closing",
              };
              return (
                <m.article
                  key={project.title}
                  className="cs-card"
                  data-h={height}
                  data-reveal=""
                  style={{ "--sp": span } as CSSProperties}
                  layout
                  initial={switched ? false : { opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: EASE_OUT }}
                >
                  {/* Links nowhere until projects get their own pages */}
                  <a
                    className="cs-link"
                    href="#top"
                    aria-label={`${project.title}, ${labelOf[project.category]}`}
                  >
                    <m.div className="cs-media" data-reveal="" variants={picture} {...blinds}>
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        priority={i === 0}
                        sizes={`(max-width: 767px) 100vw, (max-width: 1023px) 50vw, ${Math.round((span / 12) * 100)}vw`}
                      />
                      <span className="cs-slats" aria-hidden="true" />
                      <span className="cs-go" aria-hidden="true">
                        <ArrowUpRight />
                      </span>
                    </m.div>
                    <m.div className="cs-meta" data-reveal="" variants={caption} {...blinds}>
                      <span className="cs-num">{two(projects.indexOf(project) + 1)}</span>
                      <h2 className="cs-title">{project.title}</h2>
                      <span className="cs-tags">
                        {`${labelOf[project.category]} · ${project.note}`}
                      </span>
                    </m.div>
                  </a>
                </m.article>
              );
            })}
          </div>
          <p className="cs-note">Placeholder projects until your own arrive.</p>
        </div>
      </ProjectTable>
    </LazyMotion>
  );
}
