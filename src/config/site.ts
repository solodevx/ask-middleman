export const site = {
  name: "Ask Middleman",
  owner: "Darlington",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://askmiddleman.com",
  description:
    "Darlington helps people find land, houses and shortlet apartments in Benin, Lagos, Abuja and Ogun.",
  phone: "09034014784",
  phoneInternational: "2349034014784",
  email: "darlingtonisu@gmail.com",
  whatsapp: "https://wa.me/message/GVQRWRRFMRFTO1",
  company: "The Exclusive Middleman Limited",
  companyNumber: "RC 8434407",
  cities: ["Benin", "Lagos", "Abuja", "Ogun"],
  // Turn on when the client says yes to the car business
  showCars: false,
  // Turn off once every stock photo is replaced
  showPlaceholderTags: true,
} as const;

export type Brand = {
  name: string;
  line: string;
  href: string;
};

const allBrands: (Brand & { visible: boolean })[] = [
  {
    name: "The Exclusive Middleman",
    line: "Land, houses and estates",
    href: "/real-estate",
    visible: true,
  },
  {
    name: "D'Orvane Suites",
    line: "Shortlet apartments",
    href: "/suites",
    visible: true,
  },
  {
    name: "Pointier Autos",
    line: "Cars, bought and sold through us",
    href: "/autos",
    visible: site.showCars,
  },
];

export const brands: Brand[] = allBrands.filter((brand) => brand.visible);

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/exclusivemiddleman.ng" },
  { label: "TikTok", href: "https://www.tiktok.com/@theexclusivemiddleman.ng" },
];
