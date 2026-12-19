"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SocialLink } from "@/components/ui/SocialLink";
import { pages, site, socials } from "@/content/site";
import { EASE_CURTAIN, EASE_OUT } from "@/lib/motion";

const SHUT = "inset(0% 0% 100% 0%)";
const OPEN = "inset(0% 0% 0% 0%)";

/** Full-screen curtain with the page links. Render inside AnimatePresence. */
export function Menu({ id, onClose }: { id: string; onClose: () => void }) {
  const still = useReducedMotion();
  const enter = (duration: number, delay: number) =>
    still ? { duration: 0 } : { duration, delay, ease: EASE_OUT };

  return (
    <m.div
      id={id}
      className="n-menu"
      data-theme="dark"
      role="dialog"
      aria-label="Menu"
      initial={{ clipPath: SHUT }}
      animate={{ clipPath: OPEN }}
      exit={{ clipPath: SHUT, transition: { duration: still ? 0 : 0.5, ease: EASE_CURTAIN } }}
      transition={{ duration: still ? 0 : 0.75, ease: EASE_CURTAIN }}
    >
      <div className="n-wrap n-menuin">
        <ul className="n-mlist">
          {pages.map((page, i) => (
            <li key={page.href} className="n-mi">
              <m.div
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={enter(0.9, 0.28 + i * 0.07)}
              >
                <Link className="n-mlink" href={page.href} onClick={onClose}>
                  <span className="n-mnum">{`0${i + 1}`}</span>
                  <span className="n-mword">{page.label}</span>
                </Link>
              </m.div>
            </li>
          ))}
        </ul>
        <m.div
          className="n-mside"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={enter(0.8, 0.55)}
        >
          <p className="n-fhead">Start something</p>
          <Button variant="primary" href="/contact" onClick={onClose}>
            Start a project
          </Button>
          <Link className="n-mmail" href={site.emailHref} onClick={onClose}>
            {site.email}
          </Link>
          <p className="n-fhead" style={{ marginTop: 16 }}>
            Follow
          </p>
          <div className="n-msoc">
            {socials.map((social) => (
              <SocialLink key={social.label} {...social} />
            ))}
          </div>
        </m.div>
      </div>
    </m.div>
  );
}
