/** Placeholder projects. Replace names, notes and images with real work before launch. */
export const categories = [
  { id: "identity", label: "Identity" },
  { id: "digital", label: "Digital" },
  { id: "campaigns", label: "Campaigns" },
  { id: "film", label: "Film" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export interface Project {
  title: string;
  category: CategoryId;
  note: string;
  image: string;
}

export const projects: readonly Project[] = [
  {
    title: "After hours",
    category: "identity",
    note: "Bottle, label and launch kit",
    image: "/images/bottle.webp",
  },
  {
    title: "Side B",
    category: "campaigns",
    note: "Record launch, cover and posters",
    image: "/images/vinyl.webp",
  },
  {
    title: "Five floors down",
    category: "digital",
    note: "Website for a basement club",
    image: "/images/stairs.webp",
  },
  {
    title: "The empty chair",
    category: "film",
    note: "Short film, 4 minutes",
    image: "/images/chair.webp",
  },
  {
    title: "Paper trail",
    category: "identity",
    note: "Stationery for a law firm",
    image: "/images/cards.webp",
  },
  {
    title: "Night series",
    category: "campaigns",
    note: "Poster run across the city",
    image: "/images/poster.webp",
  },
  {
    title: "Pocket light",
    category: "digital",
    note: "App for a lighting brand",
    image: "/images/phone.webp",
  },
  {
    title: "Doorway",
    category: "film",
    note: "Title sequence",
    image: "/images/door.webp",
  },
  {
    title: "Long reads",
    category: "identity",
    note: "Identity for a publisher",
    image: "/images/books.webp",
  },
  {
    title: "Mirror ball",
    category: "campaigns",
    note: "Launch for a club night",
    image: "/images/sphere.webp",
  },
  {
    title: "Building blocks",
    category: "digital",
    note: "Product site for a toy maker",
    image: "/images/blocks.webp",
  },
  {
    title: "Carry out",
    category: "identity",
    note: "Packaging for a deli",
    image: "/images/bag.webp",
  },
];
