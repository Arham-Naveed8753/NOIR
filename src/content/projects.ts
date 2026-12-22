/**
 * The twelve projects, shown on Case studies and each on its own page at /work/[slug].
 * All placeholder: replace names, notes, images, numbers, quotes and credits with real work before launch.
 */
export const categories = [
  { id: "identity", label: "Identity" },
  { id: "digital", label: "Digital" },
  { id: "campaigns", label: "Campaigns" },
  { id: "film", label: "Film" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export interface Project {
  /** Its address: /work/[slug]. */
  slug: string;
  title: string;
  category: CategoryId;
  /** One line for the case study card. */
  note: string;
  image: string;
  client: string;
  year: string;
  services: string;
  /** "9 weeks". The process stages are spaced by its number. */
  timeline: string;
  brief: string;
  lit: string;
  /** The takeaway, in display type. */
  line: string;
  /** Results. A value may have a prefix or suffix, such as "+62%" or "3×"; the number in it counts up. */
  stats: { value: string; label: string }[];
  /** Four colours pulled from the image, darkest first. */
  palette: string[];
  /** Must be a real quote from the client before launch. Leave out to hide the section. */
  quote?: { text: string; by: string };
  credits: { role: string; name: string }[];
}

const placeholderQuote = {
  text: "We came in with a long list. NOIR handed back one idea, lit so well that nobody asked about the rest.",
  by: "[Client name], [Role]",
};

const placeholderCredits = [
  { role: "Creative direction", name: "Ayla Noor" },
  { role: "Design direction", name: "Rafe Hollis" },
  { role: "Design", name: "[Designer name]" },
  { role: "Development", name: "[Developer name]" },
  { role: "Photography", name: "[Photographer name]" },
];

export const projects: readonly Project[] = [
  {
    slug: "after-hours",
    title: "After hours",
    category: "identity",
    note: "Bottle, label and launch kit",
    image: "/images/bottle.webp",
    client: "Lowlight Spirits",
    year: "2026",
    services: "Brand identity, packaging, launch kit",
    timeline: "9 weeks",
    brief: "A new night-time spirit, launching against brands with fifty years of history.",
    lit: "We lit the label, nothing else: one pink line that glows under bar lighting and disappears in daylight.",
    line: "The bottle only shows its name after dark.",
    stats: [
      { value: "3×", label: "Bar listings in month one" },
      { value: "48", label: "Cities stocked" },
      { value: "2", label: "Design awards" },
    ],
    palette: ["#1f0d12", "#837578", "#9b9292", "#b7b2af"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "side-b",
    title: "Side B",
    category: "campaigns",
    note: "Record launch, cover and posters",
    image: "/images/vinyl.webp",
    client: "Marrow Records",
    year: "2026",
    services: "Campaign, cover art, posters",
    timeline: "6 weeks",
    brief: "A debut album from a band nobody had heard of, with a budget for one poster run.",
    lit: "We put the B-side first. Every poster showed the record flipped over, with one track lit.",
    line: "People went looking for the A-side.",
    stats: [
      { value: "1.2M", label: "Streams in week one" },
      { value: "600", label: "Posters, one city" },
      { value: "14", label: "Press features" },
    ],
    palette: ["#050202", "#2c2827", "#605255", "#927f85"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "five-floors-down",
    title: "Five floors down",
    category: "digital",
    note: "Website for a basement club",
    image: "/images/stairs.webp",
    client: "The Undercroft",
    year: "2026",
    services: "Website, booking, motion",
    timeline: "11 weeks",
    brief: "A basement club that wanted its website to feel like the walk downstairs.",
    lit: "Every scroll is a step down. The deeper you go, the louder the light gets.",
    line: "Bookings come from the bottom of the page.",
    stats: [
      { value: "+62%", label: "Online bookings" },
      { value: "4m 10s", label: "Average visit" },
      { value: "0", label: "Pop-ups" },
    ],
    palette: ["#312528", "#413e3c", "#7a686e", "#f9f8f5"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "the-empty-chair",
    title: "The empty chair",
    category: "film",
    note: "Short film, 4 minutes",
    image: "/images/chair.webp",
    client: "Halden Furniture",
    year: "2026",
    services: "Short film, 4 minutes",
    timeline: "7 weeks",
    brief: "A furniture brand that wanted a film without showing anyone sitting down.",
    lit: "One chair, one light, one slow turn. The story is who is missing.",
    line: "Four minutes, one take.",
    stats: [
      { value: "2.4M", label: "Views" },
      { value: "3", label: "Festival selections" },
      { value: "+31%", label: "Showroom visits" },
    ],
    palette: ["#2d2324", "#802a4b", "#a73762", "#f85499"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "paper-trail",
    title: "Paper trail",
    category: "identity",
    note: "Stationery for a law firm",
    image: "/images/cards.webp",
    client: "Fenwick & Rowe",
    year: "2026",
    services: "Identity, stationery",
    timeline: "6 weeks",
    brief: "A law firm that wanted to look trustworthy without looking like every other law firm.",
    lit: "We kept everything white, then lit one corner of every page in pink.",
    line: "The pink corner is now how clients find their letters.",
    stats: [
      { value: "120", label: "Pieces designed" },
      { value: "1", label: "Colour" },
      { value: "6", label: "Weeks" },
    ],
    palette: ["#0c0305", "#312c2c", "#59444a", "#ec97cd"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "night-series",
    title: "Night series",
    category: "campaigns",
    note: "Poster run across the city",
    image: "/images/poster.webp",
    client: "City Lights Festival",
    year: "2026",
    services: "Poster series, out of home",
    timeline: "5 weeks",
    brief: "A city festival that runs only after dark, announced in posters seen mostly by day.",
    lit: "Posters printed with a reflective ink that only fully shows under street lights.",
    line: "The posters change at sunset.",
    stats: [
      { value: "300", label: "Sites across the city" },
      { value: "+40%", label: "Ticket sales" },
      { value: "9", label: "Nights" },
    ],
    palette: ["#241f1e", "#c64376", "#ee4a8d", "#fe61b2"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "pocket-light",
    title: "Pocket light",
    category: "digital",
    note: "App for a lighting brand",
    image: "/images/phone.webp",
    client: "Lumo",
    year: "2026",
    services: "App design and build",
    timeline: "14 weeks",
    brief: "A lighting brand with a great lamp and a confusing app.",
    lit: "We cut the app to one screen and one gesture: swipe up for light.",
    line: "Setup takes eleven seconds.",
    stats: [
      { value: "4.8", label: "App store rating" },
      { value: "-70%", label: "Support calls" },
      { value: "1", label: "Screen" },
    ],
    palette: ["#000000", "#474543", "#a47997", "#d7bcd2"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "doorway",
    title: "Doorway",
    category: "film",
    note: "Title sequence",
    image: "/images/door.webp",
    client: "Northpine Hotels",
    year: "2026",
    services: "Title sequence",
    timeline: "4 weeks",
    brief:
      "A hotel group launching a series of short films and needing one title to tie them together.",
    lit: "Every film opens on the same door, lit a different colour for each city.",
    line: "One door, nine cities.",
    stats: [
      { value: "9", label: "Films" },
      { value: "12s", label: "Title length" },
      { value: "1", label: "Door" },
    ],
    palette: ["#020101", "#290714", "#491128", "#a95078"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "long-reads",
    title: "Long reads",
    category: "identity",
    note: "Identity for a publisher",
    image: "/images/books.webp",
    client: "Brume Press",
    year: "2026",
    services: "Identity, book series",
    timeline: "10 weeks",
    brief: "A small publisher about to put out its first series of twelve books.",
    lit: "Spines that light up in sequence on the shelf as the series grows.",
    line: "The shelf is the campaign.",
    stats: [
      { value: "12", label: "Books" },
      { value: "40k", label: "Copies sold" },
      { value: "1", label: "Shelf" },
    ],
    palette: ["#4a3138", "#5c5453", "#8d5d6c", "#eee7e5"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "mirror-ball",
    title: "Mirror ball",
    category: "campaigns",
    note: "Launch for a club night",
    image: "/images/sphere.webp",
    client: "Vesper Club Nights",
    year: "2026",
    services: "Launch campaign",
    timeline: "4 weeks",
    brief: "A new club night, a crowded weekend calendar, three weeks to fill the room.",
    lit: "One object, one light, shot a hundred ways. No line-up, no faces.",
    line: "Sold out on the second weekend.",
    stats: [
      { value: "100%", label: "Capacity by week two" },
      { value: "3", label: "Weeks" },
      { value: "1", label: "Image" },
    ],
    palette: ["#1a1616", "#51172e", "#9b365c", "#c23f72"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "building-blocks",
    title: "Building blocks",
    category: "digital",
    note: "Product site for a toy maker",
    image: "/images/blocks.webp",
    client: "Ostra Toys",
    year: "2026",
    services: "Product website",
    timeline: "8 weeks",
    brief: "A toy maker with beautiful wooden blocks and photos that made them look like plastic.",
    lit: "We built a site that lets you stack the blocks yourself, lit like a gallery.",
    line: "Parents play with it longer than kids.",
    stats: [
      { value: "+58%", label: "Online sales" },
      { value: "6m", label: "Average visit" },
      { value: "11", label: "Blocks" },
    ],
    palette: ["#822f4d", "#d54e81", "#fb5a9e", "#ff71ce"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
  {
    slug: "carry-out",
    title: "Carry out",
    category: "identity",
    note: "Packaging for a deli",
    image: "/images/bag.webp",
    client: "Kilnworks Deli",
    year: "2026",
    services: "Packaging, identity",
    timeline: "6 weeks",
    brief: "A neighbourhood deli going from one shop to five.",
    lit: "Black bags, one pink square: the deli is now recognisable from across the street.",
    line: "The bag became the sign.",
    stats: [
      { value: "5", label: "Shops" },
      { value: "1", label: "Square" },
      { value: "+25%", label: "Takeaway orders" },
    ],
    palette: ["#1c070e", "#2f2024", "#4a4443", "#88797d"],
    quote: placeholderQuote,
    credits: placeholderCredits,
  },
];

/** The project at this address, with its place in the list and its neighbours (the list wraps around). */
export function findProject(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) return null;
  const at = (offset: number) => projects[(index + offset + projects.length) % projects.length];
  return { project: projects[index], index, previous: at(-1), next: at(1) };
}

export const projectHref = (slug: string) => `/work/${slug}`;
