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
  // Off hides the car business everywhere. Ask the client before launch
  showCars: true,
  // Picture at the top of the land page: "valley" (hills and farmland) or "village" (Nigerian village and palm forest)
  landPicture: "valley" as "valley" | "village",
  // Turn off once every stock photo is replaced
  showPlaceholderTags: true,
} as const;

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/exclusivemiddleman.ng" },
  { label: "TikTok", href: "https://www.tiktok.com/@theexclusivemiddleman.ng" },
];
