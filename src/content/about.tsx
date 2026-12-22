import type { ReactNode } from "react";

/** Placeholder studio numbers. Values keep their leading zero. */
export const numbers = [
  { value: "12", label: "Years in the dark" },
  { value: "140", label: "Projects lit" },
  { value: "09", label: "People in the studio" },
  { value: "04", label: "Countries we ship to" },
] as const;

/** Placeholder founders, bios, images and links. */
export const founders = [
  {
    name: "Arham Naveed",
    role: "Co-founder, creative director",
    bio: "Ran the lights for a theatre before she ran a studio. Decides what gets lit.",
    image: "/images/initial1.webp",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/arham_builds?evlk=NThxenRhc2c5bXRp" },
      { label: "Behance", href: "https://www.instagram.com/arham_builds?evlk=NThxenRhc2c5bXRp" },
    ],
  },
  {
    name: "Rafe Hollis",
    role: "Co-founder, design director",
    bio: "Type nerd, recovering art director. Decides what gets left in the dark.",
    image: "/images/initial2.webp",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/arham_builds?evlk=NThxenRhc2c5bXRp" },
      { label: "Behance", href: "https://www.instagram.com/arham_builds?evlk=NThxenRhc2c5bXRp" },
    ],
  },
] as const;

export interface Brand {
  name: string;
  /** Lettering of the logo: a rounded lowercase, b condensed, c heavy capitals, d light lowercase. */
  lettering: "a" | "b" | "c" | "d";
  /** Shapes inside a 24 by 24 SVG. */
  mark: ReactNode;
}

/** Placeholder brands and marks. */
export const brands: readonly Brand[] = [
  {
    name: "Halden",
    lettering: "a",
    mark: (
      <>
        <circle cx="12" cy="12" r="9" />
        <rect x="3" y="11" width="18" height="2" fill="var(--bar)" />
      </>
    ),
  },
  { name: "Ostra", lettering: "b", mark: <path d="M12 3 22 21H2z" /> },
  {
    name: "Kilnworks",
    lettering: "c",
    mark: <path d="M3 3h18v18H3zM12 3v9h9" fill="none" stroke="currentColor" strokeWidth="3" />,
  },
  {
    name: "Marlo & Finch",
    lettering: "d",
    mark: (
      <>
        <circle cx="7" cy="12" r="5" />
        <circle cx="18" cy="12" r="3" />
      </>
    ),
  },
  { name: "Vesper", lettering: "a", mark: <path d="M15 3a9 9 0 1 0 6 15A8 8 0 0 1 15 3z" /> },
  { name: "Northpine", lettering: "c", mark: <path d="M2 20 12 4l10 16h-5l-5-8-5 8z" /> },
  {
    name: "Lumo",
    lettering: "b",
    mark: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 1v5M12 18v5M1 12h5M18 12h5M4 4l3.5 3.5M16.5 16.5 20 20M20 4l-3.5 3.5M7.5 16.5 4 20"
          stroke="currentColor"
          strokeWidth="2"
        />
      </>
    ),
  },
  {
    name: "Atlas Records",
    lettering: "d",
    mark: (
      <>
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="2" />
      </>
    ),
  },
  {
    name: "Brume",
    lettering: "a",
    mark: <path d="M2 9c3-3 5-3 8 0s5 3 8 0 3-2 4-2v4c-1 0-2 1-4 2-3 3-5 3-8 0s-5-3-8 0z" />,
  },
  { name: "Fenwick", lettering: "c", mark: <path d="M5 3h15v4H10v3h8v4h-8v7H5z" /> },
];

export const steps = [
  {
    title: "Start in the dark",
    text: "Before any colour or type, we switch everything off and ask one question: what should people see first?",
    tags: ["Workshop", "Audit", "One-line brief"],
  },
  {
    title: "Light one thing",
    text: "One idea, lit properly, beats ten lit badly. We find it, test it, and build the whole job around it.",
    tags: ["Concept", "Identity", "Prototype"],
  },
  {
    title: "Leave the rest",
    text: "Shadow is part of the design. What we leave out is what makes the one thing land, on every screen and shelf.",
    tags: ["Rollout", "Guidelines", "Launch"],
  },
] as const;
