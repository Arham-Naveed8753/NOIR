"use client";

import Image from "next/image";
import { type CSSProperties, useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { categories, type CategoryId, projects } from "@/content/projects";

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

const two = (n: number) => String(n).padStart(2, "0");

export function CaseStudies() {
  const [filter, setFilter] = useState<Filter>("all");
  const title = filters.find((f) => f.id === filter)?.label;
  const shown = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <>
      <section className="cs-head" aria-label="Case studies">
        <div className="n-wrap cs-headin">
          <Eyebrow>Case studies</Eyebrow>
          <h1 className="cs-h1">
            <span className="cs-h1in">{title}</span>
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

      <div className="cs-barwrap">
        <div className="n-wrap">
          <div className="cs-filter" role="group" aria-label="Filter projects by category">
            {filters.map(({ id, label, count }) => (
              <button
                key={id}
                type="button"
                className="cs-sw"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
              >
                {filter === id && <span className="cs-glide" aria-hidden="true" />}
                <span className="cs-lamp" aria-hidden="true" />
                <span>{label}</span>
                <span className="cs-count">{two(count)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="cs-table" aria-label="Projects">
        <div className="n-wrap">
          <div className="cs-grid">
            {shown.map((project, i) => {
              const { span, height } = rhythm(i, shown.length);
              return (
                <article
                  key={project.title}
                  className="cs-card"
                  data-h={height}
                  style={{ "--sp": span } as CSSProperties}
                >
                  {/* Links nowhere until projects get their own pages */}
                  <a
                    className="cs-link"
                    href="#top"
                    aria-label={`${project.title}, ${labelOf[project.category]}`}
                  >
                    <div className="cs-media">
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
                    </div>
                    <div className="cs-meta">
                      <span className="cs-num">{two(projects.indexOf(project) + 1)}</span>
                      <h2 className="cs-title">{project.title}</h2>
                      <span className="cs-tags">
                        {`${labelOf[project.category]} · ${project.note}`}
                      </span>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
          <p className="cs-note">Placeholder projects until your own arrive.</p>
        </div>
      </section>
    </>
  );
}
