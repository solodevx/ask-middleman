import { site } from "@/config/site";

export type BrandId = "land" | "stay" | "cars";

export type Brand = { id: BrandId; name: string; short: string; menu: { label: string; href: string }[]; socials: { label: string; href: string }[]; line: string; href: string; ask: string };

export const brandById: Record<BrandId, Brand> = {
  land: {
    id: "land",
    name: "The Exclusive Middleman",
    short: "Exclusive Middleman",
    menu: [
      { label: "Home", href: "/exclusive-middleman" },
      { label: "Plots", href: "/exclusive-middleman#results" },
      { label: "Estates", href: "/exclusive-middleman#layout" },
      { label: "Services", href: "/exclusive-middleman#services" },
      { label: "About", href: "/exclusive-middleman#about" },
      { label: "Contact", href: "/exclusive-middleman#contact" },
    ],
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/exclusivemiddleman.ng" },
      { label: "TikTok", href: "https://www.tiktok.com/@theexclusivemiddleman.ng" },
    ],
    line: "Land, acres and estates",
    href: "/exclusive-middleman",
    ask: "Hello, I'm on The Exclusive Middleman page.",
  },
  stay: {
    id: "stay",
    name: "D'Orvane Suites",
    short: "D'Orvane Suites",
    menu: [
      { label: "Home", href: "/dorvane-suites" },
      { label: "Stays", href: "/dorvane-suites#results" },
      { label: "Services", href: "/dorvane-suites#services" },
      { label: "About", href: "/dorvane-suites#about" },
      { label: "Contact", href: "/dorvane-suites#contact" },
    ],
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/dorvanesuites.ng" },
      { label: "TikTok", href: "https://www.tiktok.com/@dorvanesuits.ng" },
    ],
    line: "Suites, apartments and houses",
    href: "/dorvane-suites",
    ask: "Hello, I'm on the D'Orvane Suites page.",
  },
  cars: {
    id: "cars",
    name: "Pointier Autos",
    short: "Pointier Autos",
    menu: [
      { label: "Home", href: "/pointier-autos" },
      { label: "Cars", href: "/pointier-autos#results" },
      { label: "Services", href: "/pointier-autos#services" },
      { label: "About", href: "/pointier-autos#about" },
      { label: "Contact", href: "/pointier-autos#contact" },
    ],
    socials: [],
    line: "Cars to buy or rent",
    href: "/pointier-autos",
    ask: "Hello, I'm on the Pointier Autos page.",
  },
};

export const brands: Brand[] = [brandById.land, brandById.stay, ...(site.showCars ? [brandById.cars] : [])];

// Cars stay out of the menu and off the home page. The only way in is the footer
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Land", href: brandById.land.href },
  { label: "Suites", href: brandById.stay.href },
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
