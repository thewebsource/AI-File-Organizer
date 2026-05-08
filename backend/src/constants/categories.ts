export const CATEGORIES = [
  "Documents",
  "Images",
  "Videos",
  "Audio",
  "Code",
  "Invoices",
  "Reports",
  "Archives",
  "Others",
] as const;

export type Category = (typeof CATEGORIES)[number];
