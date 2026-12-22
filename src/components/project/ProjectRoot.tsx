"use client";

import { useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import {
  createContext,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cx } from "@/lib/cx";

/** Copy text and confirm it in a small toast. */
const CopyContext = createContext<(text: string, confirm: string) => void>(() => {});
export const useCopy = () => useContext(CopyContext);

/** How long the black cover takes to close before the next project, in ms. Matches `.pj-leaving`. */
const COVER = 650;

async function writeClipboard(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Older browsers, and pages not served over https
  const area = document.createElement("textarea");
  area.value = text;
  area.style.cssText = "position:fixed;opacity:0";
  document.body.append(area);
  area.select();
  const copied = document.execCommand("copy");
  area.remove();
  if (!copied) throw new Error("Copy failed");
}

interface ProjectRootProps {
  previous: string;
  next: string;
  children: ReactNode;
}

/**
 * The project page's frame: the toast, and moving between projects. Links marked `data-go` and the ← → keys
 * cover the page in black, then open the other project.
 */
export function ProjectRoot({ previous, next, children }: ProjectRootProps) {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [leaving, setLeaving] = useState(false);
  const [toast, setToast] = useState({ text: "", on: false });
  const toastTimer = useRef(0);
  const leaveTimer = useRef(0);

  const show = useCallback((text: string) => {
    setToast({ text, on: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast((t) => ({ ...t, on: false })), 1800);
  }, []);
  const copy = useCallback(
    (text: string, confirm: string) => {
      writeClipboard(text).then(
        () => show(confirm),
        () => show(text), // at least show it, so it can be copied by hand
      );
    },
    [show],
  );

  const go = useCallback(
    (href: string) => {
      if (reduced) {
        router.push(href);
        return;
      }
      setLeaving(true);
      clearTimeout(leaveTimer.current);
      leaveTimer.current = window.setTimeout(() => router.push(href), COVER);
    },
    [reduced, router],
  );

  // Attached as soon as the page commits, not after it paints, so no key press after a move is lost
  useLayoutEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const target = e.target as Element | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      // Not while the detail viewer or the menu is open
      if (
        document.querySelector("dialog[open]") ||
        document.documentElement.hasAttribute("data-menu-open")
      )
        return;
      go(e.key === "ArrowRight" ? next : previous);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(leaveTimer.current);
      clearTimeout(toastTimer.current);
    };
  }, [go, next, previous]);

  // Caught on the way down, before Next's Link navigates straight away
  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-go]");
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(link.getAttribute("href") ?? "/");
  };

  return (
    <CopyContext value={copy}>
      <div className={cx("pg-root pj-root", leaving && "pj-leaving")} onClickCapture={onClick}>
        {children}
        <div className={cx("pj-toast", toast.on && "is-on")} role="status" aria-live="polite">
          {toast.text}
        </div>
      </div>
    </CopyContext>
  );
}
