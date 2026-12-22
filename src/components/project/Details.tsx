"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";

/** Three crops of the project image: where to look, how far to zoom, and how fast it drifts. */
const shots = [
  { className: "pj-g1", focus: "50% 40%", zoom: 1, drift: 0.06 },
  { className: "pj-g2", focus: "25% 50%", zoom: 1.6, drift: -0.04 },
  { className: "pj-g3", focus: "75% 60%", zoom: 1.9, drift: 0.1 },
];

const Svg = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

/** How long the viewer takes to fade out, in ms. Matches `.pj-lb`. */
const FADE = 400;

/** Detail shots in an editorial grid, drifting at their own speeds, and a full-screen viewer. */
export function Details({ image, title }: { image: string; title: string }) {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closing = useRef(0);
  const [shown, setShown] = useState<number | null>(null);
  const [lit, setLit] = useState(false);
  // Bumped on every change so the picture fades in again
  const [turn, setTurn] = useState(0);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        root.current?.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
          const box = el.parentElement as HTMLElement;
          const k = Number(el.dataset.drift);
          // Moves by its distance from the middle of the screen, times its speed
          const travel = () => ((window.innerHeight + box.offsetHeight) / 2) * k;
          gsap.fromTo(
            el,
            { y: () => -travel() },
            {
              y: () => travel(),
              ease: "none",
              scrollTrigger: {
                trigger: box,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });
    },
    { scope: root },
  );

  const move = (by: number) => {
    setShown((i) => (i === null ? i : (i + by + shots.length) % shots.length));
    setTurn((t) => t + 1);
  };
  const open = (i: number, from: HTMLElement) => {
    clearTimeout(closing.current);
    opener.current = from;
    setShown(i);
    setTurn((t) => t + 1);
    dialog.current?.showModal();
    requestAnimationFrame(() => setLit(true));
  };
  const close = () => {
    setLit(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    closing.current = window.setTimeout(
      () => {
        dialog.current?.close();
        setShown(null);
        opener.current?.focus();
      },
      reduced ? 0 : FADE,
    );
  };

  useEffect(() => () => clearTimeout(closing.current), []);

  // The page stays still while the viewer is open
  useEffect(() => {
    if (!lit) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = "";
    };
  }, [lit]);

  const current = shown === null ? null : shots[shown];
  return (
    <div className="n-wrap pj-galgrid" ref={root}>
      {shots.map((shot, i) => (
        <figure key={shot.className} className={cx("pj-g", shot.className)}>
          <button
            type="button"
            className="pj-gbtn"
            aria-label={`Open detail ${i + 1} of ${shots.length} full screen`}
            aria-haspopup="dialog"
            onClick={(e) => open(i, e.currentTarget)}
          >
            <span className="pj-gimg" data-drift={shot.drift}>
              <Image
                src={image}
                alt=""
                fill
                sizes={
                  i === 0 ? "(max-width: 1440px) 92vw, 1360px" : "(max-width: 767px) 92vw, 50vw"
                }
                style={{ objectPosition: shot.focus, scale: shot.zoom } as CSSProperties}
              />
            </span>
            <span className="pj-gzoom" aria-hidden="true">
              <Svg d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </span>
          </button>
        </figure>
      ))}

      <dialog
        ref={dialog}
        className={cx("pj-lb", lit && "is-open")}
        aria-label="Detail viewer"
        data-native-scroll=""
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          else if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="pj-lbblind" aria-hidden="true">
          {Array.from({ length: 10 }, (_, j) => (
            <i key={j} style={{ "--j": j } as CSSProperties} />
          ))}
        </div>
        <figure className="pj-lbfig">
          <div className="pj-lbimg">
            {current && (
              <Image
                key={turn}
                className="is-in"
                src={image}
                alt=""
                fill
                sizes="88vw"
                style={{ objectPosition: current.focus }}
              />
            )}
          </div>
          <figcaption>
            {shown !== null && `Detail ${shown + 1} / ${shots.length}, ${title}`}
          </figcaption>
        </figure>
        <button type="button" className="pj-lbbtn pj-lbclose" aria-label="Close" onClick={close}>
          <Svg d="M6 6l12 12M18 6 6 18" />
        </button>
        <button
          type="button"
          className="pj-lbbtn pj-lbprev"
          aria-label="Previous detail"
          onClick={() => move(-1)}
        >
          <Svg d="M19 12H6M11 6l-6 6 6 6" />
        </button>
        <button
          type="button"
          className="pj-lbbtn pj-lbnext"
          aria-label="Next detail"
          onClick={() => move(1)}
        >
          <Svg d="M5 12h13M13 6l6 6-6 6" />
        </button>
      </dialog>
    </div>
  );
}
