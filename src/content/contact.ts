export const serviceOptions = [
  "Identity",
  "Website",
  "Film",
  "Campaign",
  "Packaging",
  "Not sure yet",
] as const;

export const budgetOptions = ["Under $10k", "$10k to $25k", "$25k to $50k", "$50k and up"] as const;

export const startOptions = [
  "As soon as possible",
  "In a month or two",
  "Later this year",
] as const;

/** Longest answers the form accepts, in characters. */
export const MAX_NAME = 100;
export const MAX_MESSAGE = 5000;
