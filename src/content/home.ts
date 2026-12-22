export interface FeaturedProject {
  /** Its case study page: /work/[slug]. */
  slug: string;
  title: string;
  kind: string;
  credit: string;
  image: string;
  alt: string;
  /** CSS object-position, to keep the subject in frame. */
  focus?: string;
}

/** The four projects shown full screen on the home page. Placeholders. */
export const featured: readonly FeaturedProject[] = [
  {
    slug: "after-hours",
    title: "After hours",
    kind: "Identity and packaging",
    credit: "Identity and packaging for [Client], [Year]",
    image: "/images/bottle.webp",
    alt: "A black glass bottle with a neon label on a plinth, striped by light",
    focus: "50% 40%",
  },
  {
    slug: "side-b",
    title: "Side B",
    kind: "Campaign and cover art",
    credit: "Campaign and cover art for [Client], [Year]",
    image: "/images/vinyl.webp",
    alt: "A record turning under bars of white light, with a neon label",
  },
  {
    slug: "five-floors-down",
    title: "Five floors down",
    kind: "Website",
    credit: "Website for [Client], [Year]",
    image: "/images/stairs.webp",
    alt: "A spiral staircase seen from above, falling away to a neon floor",
  },
  {
    slug: "the-empty-chair",
    title: "The empty chair",
    kind: "Short film",
    credit: "Short film for [Client], [Year]",
    image: "/images/chair.webp",
    alt: "An empty chair in a room striped with neon light",
  },
];

/** The statement. "slats" cuts the word with slats; "lamp" sets it on a neon block. */
export const statement: readonly { text: string; look?: "slats" | "lamp" }[] = [
  { text: "We" },
  { text: "start" },
  { text: "in" },
  { text: "the" },
  { text: "dark.", look: "slats" },
  { text: "Then" },
  { text: "we" },
  { text: "light" },
  { text: "one thing.", look: "lamp" },
];

export const homeServices = [
  { title: "Identity", text: "Names, marks and the rules that hold them together." },
  { title: "Digital", text: "Sites and products that move with intent." },
  { title: "Film", text: "Short films, title sequences and things that loop." },
  { title: "Campaigns", text: "One idea, lit well, in every place it has to be." },
] as const;
