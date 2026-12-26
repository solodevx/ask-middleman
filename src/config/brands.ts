import { site } from "@/config/site";

export type BrandId = "land" | "stay" | "cars";

export type Brand = { id: BrandId; name: string; short: string; nav: string; line: string; href: string; ask: string };

export const brandById: Record<BrandId, Brand> = {
  land: {
    id: "land",
    name: "The Exclusive Middleman",
    short: "Exclusive Middleman",
    nav: "Land & Estates",
    line: "Land, acres and estates",
    href: "/exclusive-middleman",
    ask: "Hello, I'm on The Exclusive Middleman page.",
  },
  stay: {
    id: "stay",
    name: "D'Orvane Suites",
    short: "D'Orvane Suites",
    nav: "Suites & Houses",
    line: "Suites, apartments and houses",
    href: "/dorvane-suites",
    ask: "Hello, I'm on the D'Orvane Suites page.",
  },
  cars: {
    id: "cars",
    name: "Pointier Autos",
    short: "Pointier Autos",
    nav: "Cars",
    line: "Cars to buy or rent",
    href: "/pointier-autos",
    ask: "Hello, I'm on the Pointier Autos page.",
  },
};

export const brands: Brand[] = [brandById.land, brandById.stay, ...(site.showCars ? [brandById.cars] : [])];

// Cars stay out of the menu and off the home page. The only way in is the footer
export const mainNav = [
  { label: "Home", href: "/" },
  { label: brandById.land.nav, href: brandById.land.href },
  { label: brandById.stay.nav, href: brandById.stay.href },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const kinds = [
  { id: "land", label: "Land", one: "land", href: "/exclusive-middleman?type=plot", image: "/placeholders/land-coast.webp", line: "Plots, acres and farmland" },
  { id: "estate", label: "Estates", one: "a plot in an estate", href: "/exclusive-middleman?type=estate", image: "/placeholders/estate-roofs.webp", line: "Planned layouts, sold in plots" },
  { id: "suite", label: "Suites", one: "a suite", href: "/dorvane-suites?type=suite", image: "/placeholders/suite-blue.webp", line: "Furnished, by the night" },
  { id: "house", label: "Houses", one: "a house", href: "/dorvane-suites?type=house", image: "/placeholders/house-palms.webp", line: "Finished homes for sale" },
] as const;

// Spread on every link that leaves the website
export const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

// Until the database exists, forms open WhatsApp with the message already written
export function whatsappMessage(text: string) {
  return `https://wa.me/${site.phoneInternational}?text=${encodeURIComponent(text)}`;
}
