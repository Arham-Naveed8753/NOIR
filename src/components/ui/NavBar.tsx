import type { Ref } from "react";
import { cx } from "@/lib/cx";
import { Wordmark } from "./Wordmark";

/** Two bars that fold into a cross when the menu is open. */
export function MenuIcon({ open }: { open?: boolean }) {
  return (
    <span className={cx("nr-burger", open && "is-open")} aria-hidden="true">
      <i />
      <i />
    </span>
  );
}

interface NavBarProps {
  homeHref?: string;
  menuOpen?: boolean;
  /** id of the menu this bar's button controls. */
  menuId?: string;
  onMenu?: () => void;
  menuButtonRef?: Ref<HTMLButtonElement>;
  className?: string;
}

export function NavBar({
  homeHref = "/",
  menuOpen = false,
  menuId,
  onMenu,
  menuButtonRef,
  className,
}: NavBarProps) {
  const label = menuOpen ? "Close" : "Menu";
  return (
    <nav className={cx("nr-nav", className)} aria-label="Main">
      <span className="nr-nav-home">
        <Wordmark href={homeHref} size={26} />
      </span>
      <button
        ref={menuButtonRef}
        type="button"
        className="nr-nav-menu"
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? menuId : undefined}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={onMenu}
      >
        <span className="nr-roll">
          <span>{label}</span>
          <span aria-hidden="true">{label}</span>
        </span>
        <MenuIcon open={menuOpen} />
      </button>
    </nav>
  );
}
