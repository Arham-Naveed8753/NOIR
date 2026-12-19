import type { SiteLink } from "@/content/site";
import { ArrowUpRight } from "./icons";

/** Pill link to a social profile. Opens a new tab once the link is a real address. */
export function SocialLink({ label, href }: SiteLink) {
  const external = /^https?:/.test(href) ? { target: "_blank", rel: "noreferrer" } : null;
  return (
    <a className="n-fsocial" href={href} {...external}>
      {label}
      <span className="n-fne">
        <ArrowUpRight />
      </span>
    </a>
  );
}
