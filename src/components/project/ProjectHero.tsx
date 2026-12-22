"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import { useCopy } from "./ProjectRoot";

interface ProjectHeroProps {
  title: string;
  image: string;
  /** "01 / 12" */
  number: string;
  total: string;
  category: string;
}

const LinkIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>
);

/** The project image behind twelve black slats that open on arrival, and the title rising under it. */
export function ProjectHero({ title, image, number, total, category }: ProjectHeroProps) {
  const copy = useCopy();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpen(true));
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(copiedTimer.current);
    };
  }, []);

  const copyLink = () => {
    copy(window.location.href, "Link copied");
    setCopied(true);
    clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className={cx("pj-hero", open && "is-open")} aria-label="Project">
      <Image className="pj-heroimg" src={image} alt="" fill priority sizes="100vw" quality={90} />
      <div className="pj-heroblind" aria-hidden="true">
        {Array.from({ length: 12 }, (_, j) => (
          <i key={j} style={{ "--j": j } as React.CSSProperties} />
        ))}
      </div>
      <div className="pj-herofade" aria-hidden="true" />
      <div className="n-wrap pj-herotext">
        <div className="pj-heroacts">
          <Link className="pj-back" href="/case-studies">
            <span aria-hidden="true">←</span> All case studies
          </Link>
          <button type="button" className="pj-back pj-copy" onClick={copyLink}>
            <LinkIcon />
            <span>{copied ? "Copied" : "Copy link"}</span>
          </button>
        </div>
        <p className="pj-num">
          <span>{number}</span> / {total}
          <i aria-hidden="true" />
          <span>{category}</span>
        </p>
        <h1 className="pj-title">
          <span className="pj-titlein">{title}</span>
        </h1>
      </div>
    </section>
  );
}
