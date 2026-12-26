import { site } from "@/config/site";

export const kinds = [
  { id: "land", label: "Land", one: "land", href: "/real-estate?type=land", image: "/placeholders/land-coast.webp", line: "Plots and acres" },
  { id: "house", label: "Houses", one: "a house", href: "/real-estate?type=house", image: "/placeholders/house-palms.webp", line: "Finished homes for sale" },
  { id: "estate", label: "Estates", one: "a plot in an estate", href: "/real-estate?type=estate", image: "/placeholders/estate-roofs.webp", line: "Planned layouts, sold in plots" },
  { id: "suite", label: "Suites", one: "a suite", href: "/suites", image: "/placeholders/suite-blue.webp", line: "Furnished shortlet apartments" },
] as const;

// Until the database exists, forms open WhatsApp with the message already written
export function whatsappMessage(text: string) {
  return `https://wa.me/${site.phoneInternational}?text=${encodeURIComponent(text)}`;
}
