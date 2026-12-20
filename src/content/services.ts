export interface Service {
  name: string;
  text: string;
  deliverables: readonly string[];
  timeline: string;
  image: string;
}

/** Placeholder descriptions and timelines. */
export const services: readonly Service[] = [
  {
    name: "Brand identity",
    text: "Names, marks and the rules that hold them together, built so one idea reads the same on a cup and a billboard.",
    deliverables: ["Naming", "Logo and marks", "Type and colour", "Brand guidelines"],
    timeline: "Usually 6 to 10 weeks",
    image: "/images/bottle.webp",
  },
  {
    name: "Digital and web",
    text: "Websites and products that move with intent. Designed and built by the same people, so nothing gets lost in hand-off.",
    deliverables: ["Websites", "Product UI", "Prototypes", "Front-end build"],
    timeline: "Usually 8 to 14 weeks",
    image: "/images/phone.webp",
  },
  {
    name: "Film and motion",
    text: "Short films, title sequences and loops. We write, shoot or animate, then cut it down to the one moment that matters.",
    deliverables: ["Brand films", "Title sequences", "Social loops", "3D and CGI"],
    timeline: "Usually 4 to 10 weeks",
    image: "/images/chair.webp",
  },
  {
    name: "Campaigns",
    text: "One idea, lit well, in every place it has to be: street, screen, store and feed.",
    deliverables: ["Campaign idea", "Key visuals", "Out of home", "Social rollout"],
    timeline: "Usually 4 to 8 weeks",
    image: "/images/poster.webp",
  },
  {
    name: "Packaging",
    text: "Boxes, bottles and bags that win the shelf in two seconds and still look good on the kitchen counter.",
    deliverables: ["Structure", "Labels", "Print production", "Retail display"],
    timeline: "Usually 6 to 12 weeks",
    image: "/images/bag.webp",
  },
  {
    name: "Editorial and print",
    text: "Books, magazines and annual reports set with care, for people who still like to hold the thing.",
    deliverables: ["Book design", "Magazines", "Reports", "Art direction"],
    timeline: "Usually 4 to 10 weeks",
    image: "/images/books.webp",
  },
];

export const engagements = [
  {
    name: "Sprint",
    length: "2 weeks",
    text: "One sharp problem, one clear answer. Good for a name, a pitch or a first look at a new idea.",
    includes: ["A single deliverable", "Two review points", "Fixed price"],
  },
  {
    name: "Project",
    length: "6 to 16 weeks",
    text: "The full job, from first workshop to launch day. Most of our work happens here.",
    includes: ["A dedicated team", "Weekly reviews", "Launch support"],
  },
  {
    name: "Retainer",
    length: "Month to month",
    text: "A studio on call. We look after your brand and keep the lights on between big moments.",
    includes: ["Monthly hours", "Priority slots", "Quarterly planning"],
  },
] as const;
