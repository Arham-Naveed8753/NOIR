/**
 * Studio-wide details. Everything in [brackets] is a placeholder to replace before launch.
 */
export interface SiteLink {
  label: string;
  href: string;
}

export const site = {
  name: "NOIR®",
  title: "NOIR® | Creative studio",
  description:
    "NOIR® is a creative studio. We find the one idea worth seeing, and light it properly.",
  email: "[hello@yourdomain]",
  /** Where email links go. Change to "mailto:..." once the address is real. */
  emailHref: "/contact",
  phone: "[+00 000 000 0000]",
  address: ["[Street address]", "[City, Country]"],
  /** IANA time zone for the studio clock. */
  timeZone: "Asia/Karachi",
  copyright: "© 2026 NOIR®. Creative studio.",
} as const;

export const pages: readonly SiteLink[] = [
  { label: "Case Studies", href: "/case-studies" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];

export const socials: readonly SiteLink[] = [
  { label: "Instagram", href: "#top" },
  { label: "LinkedIn", href: "#top" },
  { label: "Behance", href: "#top" },
  { label: "Vimeo", href: "#top" },
];

export const legal: readonly SiteLink[] = [
  { label: "Privacy", href: "#top" },
  { label: "Terms", href: "#top" },
];
