"use client";

import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { NavBar } from "@/components/ui/NavBar";
import { Menu } from "./Menu";

/** Header, full-screen menu and page content. While the menu is open the page behind it is inert. */
export function SiteShell({ children }: { children: ReactNode }) {
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    document.documentElement.setAttribute("data-menu-open", "");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.removeAttribute("data-menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="n-root" data-theme="dark" id="top">
        <div
          className="n-navwrap"
          data-theme="dark"
          data-solid={scrolled && !menuOpen ? "" : undefined}
        >
          <NavBar
            menuOpen={menuOpen}
            menuId={menuId}
            menuButtonRef={menuButton}
            onMenu={() => setMenuOpen((open) => !open)}
          />
        </div>
        <div inert={menuOpen}>{children}</div>
      </div>
      <AnimatePresence>
        {menuOpen && <Menu id={menuId} onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
